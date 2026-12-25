export function categoryLabel(category: string, zh: boolean): string {
  const map: Record<string, [string, string]> = {
    "grooming-salon": ["Grooming & Mobile", "美容与上门车"],
    "boarding-daycare": ["Boarding & Daycare", "寄养与日托"],
    "walking-sitting": ["Walking & Sitting", "遛狗与上门照护"],
    "waivers-pos": ["Waivers, SMS & POS", "免责书、短信与收银"],
    "oss-pet-ops": ["Open Source Ops", "开源运营工具"],
  };
  const pair = map[category];
  return pair ? (zh ? pair[1] : pair[0]) : category;
}

export function modelLabel(model: string, zh: boolean): string {
  const map: Record<string, [string, string]> = {
    commercial: ["Commercial", "商业订阅"],
    freemium: ["Freemium", "免费增值"],
    quote: ["Quote", "联系报价"],
    oss: ["Open Source", "开源自托管"],
  };
  const pair = map[model];
  return pair ? (zh ? pair[1] : pair[0]) : model;
}
