import type { GuideArticle } from "../../lib/guides";

const article: GuideArticle = {
  slug: "open-source-pet-business-ops-audit-2026",
  locale: "zh",
  title: "2026 开源宠物门店运营软件许可证审查",
  metaTitle: "2026 开源宠物门店运营软件审查：17 个清晰 SPDX 仓库与排除清单",
  metaDescription:
    "审查 27 个开源运营仓库（合计 401,637 颗 GitHub 星标）：详解入选 PawToucanet 目录的 17 个活跃且许可证清晰项目（153,054 星）、3 个因缺少本地配对图跳过项目及 7 个因医疗属性、停更或 NOASSERTION 排除项目。",
  kicker: "许可证与范围审查",
  publishedDate: "2026-12-25",
  readMinutes: 15,
  summary:
    "开源商业软件可以让宠物美容店、移动美容车、狗狗日托、寄养犬舍与上门照护机构省下不少软件许可费用，但并不是每个高星标项目都适合非临床宠物服务，也不是每个开源仓库都具备清晰的标准许可证。PawToucanet 在 2026-12-25 共审查了 27 个候选开源仓库（合计 401,637 颗 GitHub 星标）：最终有 17 个未归档、标准 SPDX 许可证清晰且具备本地成对图标与预览图的仓库入选视觉目录（合计 153,054 星）；另有 3 个许可证清晰且活跃的仓库（95,214 星）仅因自动采集未生成成对本地图片而未放入视觉目录；其余 7 个仓库（153,369 星）则因非标准许可（NOASSERTION）、长期停更或属于临床医疗病历系统而被明确排除。本文仅供软件价格信息参考，不构成兽医医疗建议、动物疫苗或健康证明、犬舍许可或分区规划法律意见、寄养免责条款法律意见、保险核保或 PCI-DSS 合规签认。",
  sections: [
    {
      id: "audit-scope-and-disclaimer",
      heading: "一、审查规则、非临床边界与重要声明",
      paragraphs: [
        "本文仅供软件价格信息参考，不构成兽医医疗建议、动物疫苗或健康证明、犬舍许可或分区规划法律意见、寄养免责条款法律意见、保险核保或 PCI-DSS 合规签认。下文有关开源许可证的说明仅基于 2026-12-25 抓取的 GitHub 标准 SPDX 标记，不构成正式法律意见或开源再分发审查结论。",
        "PawToucanet 全站共收录 131 个经过核实的非临床条目（商业付费 37 家、免费增值 20 家、开源运营 17 个、仅限询价平台 57 家）。本轮审查针对 27 个候选开源仓库执行四项检查条件：第一，仓库未被归档且近期仍有更新；第二，必须带有明确的标准 SPDX 开源许可证（如 MIT、Apache-2.0、GPL-3.0 或 AGPL-3.0），不接受 NOASSERTION 或混合商业自定义条款；第三，业务用途严格位于临床兽医医疗之外，不涉及医疗诊断、处方记录、疫苗证明或健康病历；第四，进入前台视觉目录前必须具备自动生成的本地成对图标与预览图。",
        "把这四项条件分开写清楚，可以避免常见汇总文章的两类误导：一是把缺少展示图片误写成许可证不合格，二是把医疗电子病历系统硬放进美容日托选型清单。27 个候选仓库合计 401,637 颗 GitHub 星标，按结果分成三组互不混淆的集合：17 个入选视觉目录（153,054 星）、3 个因图片缺失未入视觉目录（95,214 星）、7 个因许可、停更或临床范围问题被排除（153,369 星）。",
        "关于 sheltermanager/asm3 的特别范围说明：asm3（GPL-3.0，152 星）入选 17 个目录项目，但严格限定于非临床动物接收登记、犬舍笼位跟踪与领养管理流程。机构在参考本目录使用 asm3 时，必须关闭其医疗与疫苗模块，绝不能把系统记录当作兽医健康证明或官方检疫文件。",
      ],
      bullets: [
        "本轮审查候选仓库总数：27 个，合计 401,637 颗 GitHub 星标（数据日期 2026-12-25）。",
        "入选前台视觉目录：17 个未归档、标准 SPDX 清晰且图文成对仓库，合计 153,054 星，软件许可费按 0 美元计算。",
        "因缺少本地成对图片跳过：3 个许可证清晰且活跃仓库（95,214 星），并非代码或授权问题。",
        "正式排除：7 个仓库（153,369 星），包含 5 个 NOASSERTION 非标准许可仓库（139,278 星）、1 个长期停更仓库（crater-invoice-inc/crater，8,366 星）以及 1 个临床医疗病历系统（openemr/openemr，5,725 星）。",
      ],
    },
    {
      id: "catalog-distribution-and-spdx",
      heading: "二、17 个入选仓库的 SPDX 许可证分布与含义",
      paragraphs: [
        "开源许可证对不同宠物企业的影响不一样。一家单店美容院在自有服务器上仅供内部员工使用，与一家连锁品牌修改源码并向加盟店或客户对外提供在线服务，面临的合规要求差别很大。即便只是内部自建，只要涉及 AGPL-3.0 这类网络传染性较强协议，就应当清楚自己是否修改了面向宠物主人开放的网页端代码。",
        "在 17 个入选仓库（153,054 星）中，AGPL-3.0 无论仓库数量还是星标占比都排在首位，共 9 个仓库、107,534 星（占入选星标 70.3%），代表项目有 listmonk、docmost、docuseal 与 snipe-it。宽松型 MIT 许可证共 3 个仓库、33,687 星（占 22.0%），包括 laravel-crm、InvenTree 和 SolidInvoice。GPL-3.0 共 4 个仓库、5,916 星（占 3.9%），分别是 easyappointments、librebooking、seatsurfing 和 asm3。Apache-2.0 有 1 个仓库、5,917 星（占 3.9%），即 killbill。",
        "用通俗的话概括（再次提示仅供信息参考，不构成法律意见）：MIT 和 Apache-2.0 通常允许商业使用、内部部署与二次开发，主要义务是保留版权声明与许可证文本；GPL-3.0 要求在对外分发修改后的软件或安装包时公开对应修改源码；AGPL-3.0 则进一步要求只要向网络用户提供修改后的在线服务，也需要向用户提供修改后的源码。如果门店直接运行未经改动的官方镜像仅作内部管理，操作风险相对较低；一旦打算魔改代码并包装成收费产品对外售卖，必须先请专业律师审阅义务条款。",
        "从维护活跃度看，这 17 个入选仓库的最近推送时间全部落在 2026-11-27 至 2026-12-25 之间：其中 8 个在审查当日（2026-12-25）就有更新，3 个在 2026-12-24 更新，1 个在 2026-12-23 更新，3 个在 2026-12-21 更新，1 个在 2026-12-17 更新，最久未推送的 classroombookings 也仅隔不到一个月。",
      ],
      table: {
        caption: "表 1. 2026 年 27 个开源候选仓库筛选漏斗与 SPDX 分布（401,637 星）",
        headers: ["审查分组 / 许可证类型", "仓库数", "星标合计", "占入选星标比例", "代表仓库"],
        rows: [
          ["入选：AGPL-3.0", "9", "107,534", "70.3%", "listmonk、docmost、docuseal、snipe-it、homebox、zammad、plunk、freescout、classroombookings"],
          ["入选：MIT", "3", "33,687", "22.0%", "laravel-crm、InvenTree、SolidInvoice"],
          ["入选：Apache-2.0", "1", "5,917", "3.9%", "killbill"],
          ["入选：GPL-3.0", "4", "5,916", "3.9%", "easyappointments、librebooking、seatsurfing、asm3*"],
          ["小计：入选视觉目录", "17", "153,054", "100.0%", "未归档、标准 SPDX 清晰、图文成对"],
          ["图片跳过（标准 SPDX）", "3", "95,214", "未入视觉目录", "calcom/cal.diy、frappe/erpnext、alfio-event/alf.io"],
          ["排除（非标准许可 / 停更 / 医疗）", "7", "153,369", "已排除", "5 个 NOASSERTION 仓库、crater-invoice-inc/crater、openemr/openemr"],
          ["审查总计", "27", "401,637", "不适用", "核实快照日期 2026-12-25"],
        ],
      },
      bullets: [
        "*sheltermanager/asm3 仅限非临床动物接收、犬舍笼位跟踪与领养管理，必须关闭医疗与疫苗模块。",
        "入选项目均按 0 美元软件许可费计入模型；服务器租赁、备份、邮件中继、短信接口与人工维护成本另计。",
        "占入选星标比例保留一位小数（70.3% + 22.0% + 3.9% + 3.9% 因四舍五入合计 100.1%）。",
      ],
    },
    {
      id: "complete-17-surviving-matrix",
      heading: "三、17 个入选视觉目录开源仓库完整清单",
      paragraphs: [
        "表 2 完整列出 PawToucanet 中全部 17 个 oss-pet-ops 入选仓库的名称、GitHub 路径、星标数、SPDX 许可证、最近推送日期以及允许使用的非临床宠物门店场景。这些工具并非 Gingr、MoeGo 或 Time To Pet 的一对一替代品，而是分别对应商业软件组合中占比最重的后台模块——电子免责书、预约日历、房间或笼位预订、客户关系管理、客服工单、车辆与设备登记、零售消耗品库存、内部操作手册、邮件提醒与开票。",
        "对于想控制年度固定支出的成长型宠物机构而言，最稳妥的做法是对照表 2 按业务痛点挑选一到两个高活跃项目逐步替换昂贵的附加 SaaS 订阅，而不是一次性试图用开源拼出一整套前台收银与排班系统。",
      ],
      table: {
        caption: "表 2. PawToucanet 17 个标准 SPDX 入选开源仓库完整对照表（按星标降序）",
        headers: ["项目名", "GitHub 仓库", "星标数", "SPDX 许可", "最近推送", "核准的非临床宠物运营用途"],
        rows: [
          ["listmonk", "knadh/listmonk", "24,845", "AGPL-3.0", "2026-12-25", "自托管客户邮件简报与节假日寄养通知"],
          ["laravel-crm", "krayin/laravel-crm", "24,424", "MIT", "2026-12-21", "客户关系记录、企业合作与线索跟进"],
          ["docmost", "docmost/docmost", "22,740", "AGPL-3.0", "2026-12-24", "美容操作手册、犬舍检查表与员工培训文档"],
          ["docuseal", "docusealco/docuseal", "19,410", "AGPL-3.0", "2026-12-21", "电子免责书与线上签署登记表"],
          ["snipe-it", "grokability/snipe-it", "15,426", "AGPL-3.0", "2026-12-25", "美容车设备、电剪、吹水机、平板与钥匙资产登记"],
          ["InvenTree", "inventree/InvenTree", "8,257", "MIT", "2026-12-25", "洗护液、零食零售、牵引绳与耗材库存"],
          ["homebox", "sysadminsmedia/homebox", "8,222", "AGPL-3.0", "2026-12-17", "适合个人或小店的轻量门店资产清单"],
          ["zammad", "zammad/zammad", "6,230", "AGPL-3.0", "2026-12-23", "多渠道客户支持与投诉工单处理"],
          ["killbill", "killbill/killbill", "5,917", "Apache-2.0", "2026-12-24", "周期会员卡与日托次卡计费引擎"],
          ["plunk", "useplunk/plunk", "5,690", "AGPL-3.0", "2026-12-25", "预约确认类事务邮件与自动化触发"],
          ["freescout", "freescout-help-desk/freescout", "4,744", "AGPL-3.0", "2026-12-25", "轻量前台共享邮箱与客服收件箱"],
          ["easyappointments", "alextselegidis/easyappointments", "4,567", "GPL-3.0", "2026-12-21", "洗护美容时段预约与上门照护见面安排"],
          ["SolidInvoice", "SolidInvoice/SolidInvoice", "1,006", "MIT", "2026-12-25", "报价单、账单开具与轻量收款记录"],
          ["librebooking", "LibreBooking/librebooking", "873", "GPL-3.0", "2026-12-25", "寄养套间、美容台、烘干间与场地预约"],
          ["seatsurfing", "seatsurfing/seatsurfing", "324", "GPL-3.0", "2026-12-25", "日托按日名额与工位容量预订"],
          ["classroombookings", "classroombookings/classroombookings", "227", "AGPL-3.0", "2026-11-27", "训练室、活动草坪与室内分区时段表"],
          ["asm3", "sheltermanager/asm3", "152", "GPL-3.0", "2026-12-24", "仅限非临床接收、犬舍跟踪与领养（须关闭医疗与疫苗模块）"],
        ],
      },
    },
    {
      id: "role-by-role-deployment-map",
      heading: "四、按宠物门店日常业务分模块选用指南",
      paragraphs: [
        "商业垂直软件往往把预约、免责书、客户沟通、耗材登记和内部文档打包进不断涨价的月付套餐。对需要控制成本的多门店或车队老板来说，按单一高频痛点选型比强求一套开源工具包揽全部功能要靠谱得多。",
        "时段预约与场地分配有 4 个活跃工具可选：easyappointments（GPL-3.0，4,567 星）适合美容洗护、剪指甲或上门照护初访预约；librebooking（GPL-3.0，873 星）适合管理寄养房间、美容台、吹干间或移动车排班等共享资源；seatsurfing（GPL-3.0，324 星）适合按天控制狗狗日托接待上限；classroombookings（AGPL-3.0，227 星）适合排布训练课程场地与室外活动时段。",
        "电子免责书与客户沟通是最快能省出商业订阅费的环节。docuseal（AGPL-3.0，19,410 星）支持手机端签署 PDF 免责书与新客登记表，不按提交份数加收超额费（前提仍是免责书文本须由当地执业律师审阅）。listmonk（AGPL-3.0，24,845 星）适合批量发送节日寄养提醒与促销邮件，plunk（AGPL-3.0，5,690 星）适合自动发送预约确认与变更邮件。前台咨询与售后方面，只需要简洁共享邮箱的门店可选 freescout（AGPL-3.0，4,744 星），需要多渠道工单的可选 zammad（AGPL-3.0，6,230 星）；维护长期客户跟进与商业合作线索时可配合 laravel-crm（MIT，24,424 星）。",
        "车辆设备、库存、操作手册与开票方面，拥有多辆移动美容车或多门店的团队适合用 snipe-it（AGPL-3.0，15,426 星）给电剪、吹水机、平板和钥匙盒贴资产标签，小型单店若觉得功能过重可改用 homebox（AGPL-3.0，8,222 星）。洗护液、零食零售与耗材盘点适合交给 InvenTree（MIT，8,257 星）。门店闭店流程、洗护SOP 与新人培训资料可以集中放进 docmost（AGPL-3.0，22,740 星）。轻量报价与开票可选 SolidInvoice（MIT，1,006 星），需要复杂周期会员计费时则考虑 killbill（Apache-2.0，5,917 星）。最后再次强调：asm3（GPL-3.0，152 星）只能用于非临床接收登记、犬舍笼位与领养管理，上线前必须关闭医疗和疫苗模块。",
      ],
      bullets: [
        "多门店最快见效组合：自建 docuseal 省去按份数累加的电子签超额费，免责文本由律师审定。",
        "移动美容车队最直接对照：自建 snipe-it（0 美元许可）对比官方 Snipe-IT 托管版（年付折合 33.33 美元/月，月付 39.99 美元）。",
        "严格遵守非临床范围：不要把法定兽医诊断或疫苗认证文件放进未经医疗合规认证的开源后台。",
      ],
    },
    {
      id: "media-skipped-and-excluded-repos",
      heading: "五、为何 3 个仓库因图片跳过、另外 7 个被明确排除",
      paragraphs: [
        "一份严谨的选型审查必须把“没有展示出来的项目”也交代清楚，避免读者以为名单漏查或误解排除原因。除了入选视觉目录的 17 个仓库之外，本轮审查还覆盖了 10 个知名项目（合计 248,583 颗星标），它们分属两个性质完全不同的名单。",
        "第一组是 3 个许可证清晰且维护活跃、但未进入视觉目录的仓库（合计 95,214 星）：calcom/cal.diy（51,090 星，MIT，最近推送 2026-12-25）、frappe/erpnext（42,484 星，GPL-3.0，最近推送 2026-12-25）和 alfio-event/alf.io（1,640 星，GPL-3.0，最近推送 2026-12-15）。它们没有出现在 PawToucanet 前台卡片中，唯一原因是自动化本地图片采集没有生成成对的图标和预览图——绝不是因为授权有问题或停止维护。如果团队正在考察开源预约排程或大型 ERP，仍可自行评估。",
        "第二组是 7 个因授权、维护状态或业务范围不合规而被正式排除的仓库（合计 153,369 星）。其中 5 个热门项目——twentyhq/twenty（62,711 星）、chatwoot/chatwoot（41,921 星）、formbricks/formbricks（13,445 星）、invoiceninja/invoiceninja（10,790 星）与 akaunting/akaunting（10,411 星），合计 139,278 星——在标准许可检测中均显示为 NOASSERTION，通常是因为仓库混用了自定义商业条款、源码可见限制或企业目录例外授权。还有一个开票工具 crater-invoice-inc/crater（8,366 星，AGPL-3.0）虽许可证清晰，但最近推送停留在 2024-08-10，超过两年没有更新，不再适合部署在公网处理账单。",
        "最后一个被明确排除的是 openemr/openemr（5,725 星，GPL-3.0，最近推送 2026-12-25）。它虽然活跃且使用标准 GPL-3.0 许可证，但本质上是面向持牌医疗诊所、诊断记录与处方病历的临床电子健康记录系统（EHR）。把它纳入宠物美容、日托、寄养与上门照护软件目录会模糊法律边界，误导读者以为目录涵盖兽医临床系统，因此按业务范围规定予以永久排除。",
      ],
      table: {
        caption: "表 3. 因缺少本地成对图片而未入视觉目录的 3 个标准 SPDX 仓库（95,214 星）",
        headers: ["GitHub 仓库", "星标数", "SPDX 许可", "最近推送", "未入视觉目录原因"],
        rows: [
          ["calcom/cal.diy", "51,090", "MIT", "2026-12-25", "自动本地采集缺少成对图标与预览图（许可清晰且活跃）"],
          ["frappe/erpnext", "42,484", "GPL-3.0", "2026-12-25", "自动本地采集缺少成对图标与预览图（许可清晰且活跃）"],
          ["alfio-event/alf.io", "1,640", "GPL-3.0", "2026-12-15", "自动本地采集缺少成对图标与预览图（许可清晰且活跃）"],
        ],
      },
    },
    {
      id: "excluded-seven-breakdown",
      heading: "六、7 个被正式排除仓库的逐项说明",
      paragraphs: [
        "表 4 逐个记录 7 个排除仓库的关键信息，方便技术负责人快速核查为什么这些高星标名字不在 PawToucanet 目录里。可以看到，NOASSERTION 非标准许可占了排除星标总数的 90.8%（139,278 / 153,369）。这并不是说那 5 个软件绝对不能用，而是提醒买家不要在没有逐行阅读仓库 LICENSE 文件和商业例外条款前，想当然地以为它们等同于标准 MIT、Apache-2.0、GPL-3.0 或 AGPL-3.0。",
        "对于 crater-invoice-inc/crater 这类停更超过两年的财务开票软件，最大隐患是依赖库缺乏安全修复，公网暴露后容易危及客户地址和账单资料；而 openemr/openemr 的排除则属于业务边界限制，即便未来持续高频更新也不会收录。",
      ],
      table: {
        caption: "表 4. 2026-12-25 审查排除的 7 个开源仓库明细（合计 153,369 星）",
        headers: ["GitHub 仓库", "星标数", "检测到的许可", "最近推送", "排除原因"],
        rows: [
          ["twentyhq/twenty", "62,711", "NOASSERTION", "2026-12-25", "缺少标准 SPDX 标识（自定义或混合许可条款）"],
          ["chatwoot/chatwoot", "41,921", "NOASSERTION", "2026-12-25", "缺少标准 SPDX 标识（自定义或混合许可条款）"],
          ["formbricks/formbricks", "13,445", "NOASSERTION", "2026-12-25", "缺少标准 SPDX 标识（自定义或混合许可条款）"],
          ["invoiceninja/invoiceninja", "10,790", "NOASSERTION", "2026-12-25", "缺少标准 SPDX 标识（自定义或混合许可条款）"],
          ["akaunting/akaunting", "10,411", "NOASSERTION", "2026-12-18", "缺少标准 SPDX 标识（自定义或混合许可条款）"],
          ["crater-invoice-inc/crater", "8,366", "AGPL-3.0", "2024-08-10", "维护停滞（最近推送为 2024-08-10）"],
          ["openemr/openemr", "5,725", "GPL-3.0", "2026-12-25", "临床医疗 EHR 系统，超出非临床宠物服务范围"],
        ],
      },
    },
    {
      id: "total-cost-of-self-hosting",
      heading: "七、商业 SaaS 订阅费与 0 美元许可开源软件对比",
      paragraphs: [
        "软件许可费为 0 美元并不等于总成本为零。表 5 用 PawToucanet 目录内公开核实的商业报价与对应标准 SPDX 开源项目一一配对，其中包括最直接的同源对照：Snipe-IT 官方托管版（年付 399.99 美元折合每月 33.33 美元，月付 39.99 美元）对比自建 snipe-it（AGPL-3.0，0 美元许可）。以一家 5 人团队为例，如果把 PandaDoc Starter（1 座年付 19 美元）、Brevo Starter（年付折合 8.08 美元）、Help Scout Standard（1 座年付 25 美元）、Sortly Advanced（年付 24 美元）、Notion Plus（2 座共 20 美元）和 Xero Early（27 美元）这 6 项商业工具合计起来，每月软件许可费为 123.08 美元（年支出 1,476.96 美元）。",
        "为避免编造价格，本文不随意给出云服务器报价，但提醒企业在决定自建前逐项估算五类真实支出：云主机与硬盘费用、自动异地加密备份（并定期测试恢复）、外部邮件中继与短信网关费（避免客户收不到预约通知）、系统补丁与故障排查工时，以及收款安全边界（切勿自行存储银行卡信息，付款一律交给托管支付网关）。对只有 1 到 2 人的个人美容师来说，每月花 29 至 69 美元买省心的成品软件，通常比周末花几小时维护容器划算得多；对拥有稳定技术维护能力的多门店或车队企业来说，优先把电子免责书、资产台账、SOP 手册和客服收件箱迁往开源工具，既能保留数据控制权，也能避免被按人涨价长期牵制。",
        "另外需要注意，SolidInvoice 和 killbill 只处理报价、开票与周期账单，不替代各国税务申报或薪资核算软件；财务报表仍应交给专业会计软件或持牌会计师核查。",
      ],
      table: {
        caption: "表 5. 已核实商业 SaaS 报价与 0 美元许可开源软件对照表（2026 美元）",
        headers: ["业务功能", "对应商业 SaaS", "商业年付折合（月付）", "标准 SPDX 开源替代", "许可费", "自托管主要取舍"],
        rows: [
          ["设备与车队资产", "Snipe-IT Hosted", "33.33 美元（月付 39.99）", "snipe-it（AGPL-3.0）", "0 美元", "功能同源；需自行做备份与版本升级"],
          ["电子免责书与签章", "PandaDoc Starter（1 座）", "19.00 美元（月付 35）", "docuseal（AGPL-3.0）", "0 美元", "无份数加价；文本仍须律师审阅"],
          ["邮件简报与群发", "Brevo Starter", "8.08 美元（月付 9）", "listmonk（AGPL-3.0）", "0 美元", "需自配 SMTP 中继并关注送达率"],
          ["前台共享客服邮箱", "Help Scout Standard（1 座）", "25.00 美元（月付 30）", "freescout（AGPL-3.0）", "0 美元", "资源占用低；需维护收发邮箱与反垃圾"],
          ["洗护耗材与零食库存", "Sortly Advanced", "24.00 美元（月付 49）", "InvenTree（MIT）", "0 美元", "物料与 SKU 管理更细；初始配置门槛高"],
          ["美容 SOP 手册库", "Notion Plus（2 座）", "20.00 美元", "docmost（AGPL-3.0）", "0 美元", "数据完全自主保存；需自行更新"],
          ["报价与基础开票", "Xero Early", "27.00 美元", "SolidInvoice（MIT）", "0 美元", "适合简单开票；不含税务申报与算薪"],
          ["时段预约安排", "Cal.com Teams（1 座）", "12.00 美元", "easyappointments（GPL-3.0）", "0 美元", "时段灵活；短信与收款接口需自配"],
        ],
      },
      bullets: [
        "上述 6 项常见商业配套月费合计（PandaDoc + Brevo + Help Scout + Sortly + Notion×2 + Xero Early）= 123.08 美元/月（年支出 1,476.96 美元）。",
        "上线前请逐项检查服务器所在区域、证书自动续期、异地备份恢复测试及员工分级权限。",
        "多数成长型团队更适合混合搭配：核心预约和收款继续用商业软件，免责书、手册、资产与共享邮箱按需自托管。",
      ],
    },
  ],
  faqs: [
    {
      q: "为什么审查了 27 个仓库，PawToucanet 视觉目录只展示了 17 个？",
      a: "27 个候选仓库（合计 401,637 星）中，只有 17 个同时满足未归档、标准 SPDX 清晰、非临床范围且具备本地成对图标与预览图（合计 153,054 星）。另有 3 个许可清晰且活跃的仓库（95,214 星）仅因自动图片采集缺图跳过，其余 7 个仓库（153,369 星）因 NOASSERTION、停更或临床医疗属性被排除。",
    },
    {
      q: "openemr/openemr 很活跃且是 GPL-3.0，为什么仍然被排除？",
      a: "openemr/openemr（5,725 星，GPL-3.0，最近推送 2026-12-25）属于临床电子健康记录（EHR）系统，面向持牌诊所、诊断记录与处方病历。PawToucanet 严格只收录非临床宠物美容、移动车、日托、寄养与上门照护工具，因此医疗病历系统不在范围内。",
    },
    {
      q: "既然排除了医疗类软件，为什么收录了 sheltermanager/asm3？",
      a: "asm3（GPL-3.0，152 星，最近推送 2026-12-24）仅按非临床动物接收登记、犬舍笼位跟踪与领养管理用途收录。目录明确要求使用者关闭其医疗与疫苗模块，不得将其记录用作兽医健康证明。",
    },
    {
      q: "calcom/cal.diy、frappe/erpnext 和 alfio-event/alf.io 被跳过是因为有问题吗？",
      a: "不是。这三个项目都具备标准 SPDX 许可证并保持活跃更新：calcom/cal.diy（51,090 星，MIT，2026-12-25）、frappe/erpnext（42,484 星，GPL-3.0，2026-12-25）与 alfio-event/alf.io（1,640 星，GPL-3.0，2026-12-15）。它们未入视觉目录仅仅因为自动本地采集缺少成对的图标和预览图。",
    },
    {
      q: "twentyhq/twenty 等 5 个项目的 NOASSERTION 标记代表什么意思？",
      a: "NOASSERTION 表示自动许可证识别未能确认单一标准 SPDX 协议，常见于包含自定义商业条款、源码可见限制或企业目录例外授权的仓库。为防止读者误把它们当作 MIT、Apache-2.0、GPL-3.0 或 AGPL-3.0 使用，这 5 个项目（合计 139,278 星）未列入标准 SPDX 推荐清单。",
    },
    {
      q: "crater-invoice-inc/crater 也是 AGPL-3.0，为什么没有入选？",
      a: "crater-invoice-inc/crater（8,366 星，AGPL-3.0）的最近推送停留在 2024-08-10，距离 2026-12-25 审查日期已超过两年。部署在公网的账单系统必须持续接收安全修复，因此停更项目予以排除。",
    },
    {
      q: "宠物店自建 AGPL-3.0 项目（占入选 17 个里的 9 个）需要担心吗？",
      a: "AGPL-3.0 是标准 SPDX 开源许可证，在 17 个入选项目中占 9 个（107,534 星）。本指南不构成法律意见；一般而言，如果只是部署未改动的官方镜像供内部使用风险较低，但若对代码做二次开发并向客户开放网页服务，应提前咨询熟悉开源条款的专业律师。",
    },
    {
      q: "中小美容院适合用开源软件全部替代 MoeGo 或 Gingr 吗？",
      a: "通常不建议一步到位全部替换。这 17 个仓库都不直接内置宠物美容造型备注、日托混群排班或按路线计费的上门照护流程。更稳妥的办法是保留主力商业预约与托管收银，先把电子免责书、设备台账、SOP 文档和共享客服邮箱逐步迁往标准 SPDX 开源方案。",
    },
  ],
  sources: [
    { label: "knadh/listmonk (AGPL-3.0)", url: "https://github.com/knadh/listmonk" },
    { label: "krayin/laravel-crm (MIT)", url: "https://github.com/krayin/laravel-crm" },
    { label: "docmost/docmost (AGPL-3.0)", url: "https://github.com/docmost/docmost" },
    { label: "docusealco/docuseal (AGPL-3.0)", url: "https://github.com/docusealco/docuseal" },
    { label: "grokability/snipe-it (AGPL-3.0)", url: "https://github.com/grokability/snipe-it" },
    { label: "inventree/InvenTree (MIT)", url: "https://github.com/inventree/InvenTree" },
    { label: "sysadminsmedia/homebox (AGPL-3.0)", url: "https://github.com/sysadminsmedia/homebox" },
    { label: "zammad/zammad (AGPL-3.0)", url: "https://github.com/zammad/zammad" },
    { label: "killbill/killbill (Apache-2.0)", url: "https://github.com/killbill/killbill" },
    { label: "useplunk/plunk (AGPL-3.0)", url: "https://github.com/useplunk/plunk" },
    { label: "freescout-help-desk/freescout (AGPL-3.0)", url: "https://github.com/freescout-help-desk/freescout" },
    { label: "alextselegidis/easyappointments (GPL-3.0)", url: "https://github.com/alextselegidis/easyappointments" },
    { label: "SolidInvoice/SolidInvoice (MIT)", url: "https://github.com/SolidInvoice/SolidInvoice" },
    { label: "LibreBooking/librebooking (GPL-3.0)", url: "https://github.com/LibreBooking/librebooking" },
    { label: "seatsurfing/seatsurfing (GPL-3.0)", url: "https://github.com/seatsurfing/seatsurfing" },
    { label: "classroombookings/classroombookings (AGPL-3.0)", url: "https://github.com/classroombookings/classroombookings" },
    { label: "sheltermanager/asm3 (GPL-3.0，仅限非临床用途)", url: "https://github.com/sheltermanager/asm3" },
    { label: "Snipe-IT 官方托管定价", url: "https://snipeitapp.com/pricing" },
  ],
};

export default article;
