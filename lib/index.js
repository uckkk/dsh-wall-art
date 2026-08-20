import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "挂画摆放";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "wall_art",
    description: "挂画摆放：按参数返回家居软装搭配方案。",
    parameters: {"room":{"type":"string","description":"房间（客厅/卧室/餐厅/走廊/书房），默认客厅"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const room = a.room || "客厅";
  const rows = {
    "客厅": { pick: "沙发背景组合画（3-5幅）", height: "画中心距地150cm", tip: "组合画间距8-10cm" },
    "卧室": { pick: "床头上方单幅/双幅", height: "画底边距床头20-30cm", tip: "卧室挂画选柔和色" },
    "餐厅": { pick: "餐桌上方单幅（食物题材）", height: "画底边距桌面30-40cm", tip: "餐厅挂画暖色调" },
    "走廊": { pick: "照片墙（错落排列）", height: "中心距地150cm", tip: "走廊照片墙温馨" },
    "书房": { pick: "字画/地图", height: "视线高度", tip: "书房挂画安静淡雅" },
  };
  const r = rows[room] || rows["客厅"];
  return { output: { room, pick: r.pick, height: r.height, tip: r.tip, note: "挂画法则：中心距地150cm（视平线）、组合画间距统一、色彩与软装呼应。" } };
})(args),
  }));
}

export { apply, inject, name };
