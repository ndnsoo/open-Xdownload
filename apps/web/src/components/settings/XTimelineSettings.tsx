import { Input, Select } from "@douyinfe/semi-ui";
import { Radio } from "lucide-react";
import type { AppConfig } from "../../lib/api";
import { t } from "../../lib/i18n";

export function XTimelineSettings({ draft, onChange }: { draft: AppConfig; onChange: (patch: Partial<AppConfig>) => void }) {
  const mode = draft.xTimelineMode ?? "auto";
  const manual = mode === "manual";
  return <section id="settings-x-timeline" className="semi-settings-section">
    <h2 className="settings-section-title"><Radio size={16} />{t("X 时间线接口")}</h2>
    <p className="settings-help">{t("X 私有 GraphQL 接口变化时可切换预设；手动模式允许填写社区公布的新接口。保存后新任务生效。")}</p>
    <div className="settings-field-grid">
      <label className="settings-field"><span>{t("接口模式")}</span><Select value={mode} onChange={(v) => onChange({ xTimelineMode: String(v) as AppConfig["xTimelineMode"] })} optionList={[
        {value:"auto",label:t("自动（优先新版）")},{value:"new",label:t("新版 UserTweets")},{value:"legacy",label:t("旧版 UserTweets")},{value:"originals",label:t("UserOriginalsTimeline")},{value:"manual",label:t("手动配置")}
      ]} /></label>
      <label className="settings-field"><span>{t("Operation")}</span><Input disabled={!manual} value={draft.xTimelineOperation ?? ""} placeholder="UserTweets" onChange={(v)=>onChange({xTimelineOperation:v})}/></label>
      <label className="settings-field"><span>{t("Query ID")}</span><Input disabled={!manual} value={draft.xTimelineQueryId ?? ""} placeholder="q6xj5bs0hapm9309hexA_g" onChange={(v)=>onChange({xTimelineQueryId:v})}/></label>
      <label className="settings-field"><span>{t("返回路径（可选）")}</span><Input disabled={!manual} value={draft.xTimelineResponsePath ?? ""} placeholder="data.user.result.timeline.timeline.instructions" onChange={(v)=>onChange({xTimelineResponsePath:v})}/></label>
    </div>
  </section>;
}
