import { fileURLToPath } from "node:url";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test as base } from "@playwright/test";
import httpServer from "http-server";

// Cada teste tem o próprio servidor, para o de modo offline poder desligar o seu.
const test = base.extend({
  site: async ({ page }, usar) => {
    const servidor = httpServer.createServer({ root: fileURLToPath(new URL("..", import.meta.url)), cache: -1 });
    await new Promise((pronto) => servidor.listen(0, "127.0.0.1", pronto));
    const erros = [];
    page.on("pageerror", (e) => erros.push(e.message));
    const desligar = () => { servidor.server.close(); servidor.server.closeAllConnections(); };
    const url = `http://127.0.0.1:${servidor.server.address().port}/`;
    await page.goto(url);
    await usar({ url, desligar });
    desligar();
    expect(erros).toEqual([]);
  },
});

test("registra o dia, conclui e continua depois de recarregar", async ({ page, site }) => {
  await page.getByRole("button", { name: "Ver o primeiro dia" }).click();
  await page.getByLabel("Missão feita").check();
  await page.getByLabel("Tempo de tela hoje").fill("2h30");
  await page.getByRole("button", { name: "Concluir o dia" }).click();
  await expect(page.locator("#numero")).toHaveText("Dia 1 de 21");
  await expect(page.locator("#feito")).toBeVisible();
  await page.goto(site.url);
  await expect(page.locator("#numero")).toHaveText("Dia 2 de 21");
  await expect(page.locator("#fato-dias")).toHaveText("1");
  await expect(page.locator("#fato-tela")).toHaveText("2h30");
});

test("o primeiro toque depois de escrever não se perde", async ({ page, site }) => {
  await page.getByLabel("Observações do dia").fill("Primeiro dia");
  await page.getByRole("button", { name: /^Dia 5,/ }).click();
  await expect(page.locator("#numero")).toHaveText("Dia 5 de 21");
});

test("exporta, apaga tudo, desfaz e importa", async ({ page, site }) => {
  await page.getByLabel("Observações do dia").fill("Primeiro dia");
  await page.getByLabel("Treinei").check();
  const espera = page.waitForEvent("download");
  await page.getByRole("button", { name: "Exportar" }).click();
  const arquivo = await (await espera).path();
  const apagar = async () => {
    await page.getByRole("button", { name: "Recomeçar do zero" }).click();
    await page.getByRole("button", { name: "Apagar tudo" }).click();
    await expect(page.getByLabel("Treinei")).not.toBeChecked();
  };
  await apagar();
  await page.getByRole("button", { name: "Desfazer" }).click();
  await expect(page.getByLabel("Treinei")).toBeChecked();
  await apagar();
  await page.locator("#arquivo").setInputFiles(arquivo);
  await expect(page.getByLabel("Observações do dia")).toHaveValue("Primeiro dia");
});

test("abre e salva com o servidor desligado", async ({ page, site }) => {
  await expect(page.locator("#offline")).toBeVisible();
  site.desligar();
  await page.reload();
  await page.getByLabel("Orei ou li a Palavra").check();
  await page.goto(site.url + "index.html?origem=icone");
  await expect(page.getByLabel("Orei ou li a Palavra")).toBeChecked();
  const [fontes, foto] = await page.evaluate(async () => {
    const imagem = document.querySelector("#registros img");
    imagem.loading = "eager";
    await imagem.decode();
    return [(await document.fonts.load("16px Manrope")).length, imagem.naturalWidth];
  });
  expect(fontes).toBeGreaterThan(0);
  expect(foto).toBeGreaterThan(0);
});

test("continua os registros da versão anterior", async ({ page, site }) => {
  const dia = { orei: true, treinei: false, missao: true, gasto: false, tempo: "2h", valor: "", nota: "antiga", done: true };
  await page.evaluate((d) => localStorage.setItem("21dias-sem-celular-v1", JSON.stringify({ days: { 1: d, 2: d, 3: { ...d, done: false } }, current: 3 })), dia);
  await page.reload();
  await expect(page.locator("#numero")).toHaveText("Dia 3 de 21");
  await expect(page.getByLabel("Observações do dia")).toHaveValue("antiga");
  await expect(page.locator("#fato-dias")).toHaveText("2");
});

test("imprime os 21 dias e só eles", async ({ page, site }) => {
  await page.evaluate(() => { window.print = () => { window.imprimiu = true; }; });
  await page.locator("#sobre .imprimir").click();
  expect(await page.evaluate(() => window.imprimiu)).toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("#papel article")).toHaveCount(21);
  await expect(page.locator("#papel article").last()).toBeVisible();
  await expect(page.locator("main")).toBeHidden();
});

for (const colorScheme of ["light", "dark"]) {
  test(`acessibilidade e largura de celular, tema ${colorScheme}`, async ({ page, site }) => {
    await page.emulateMedia({ colorScheme });
    const conferir = async () => {
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
    };
    await conferir();
    await page.getByLabel("Tempo de tela hoje").fill("3h");
    await page.getByRole("button", { name: "Concluir o dia" }).click();
    await page.setViewportSize({ width: 360, height: 740 });
    await conferir();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  });
}
