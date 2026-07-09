import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";

export interface Incident {
  id: string;
  company_name: string;
  industry: string;
  cut_date: string;
  cut_action: string;
  cut_source: string;
  friction_date: string;
  friction_action: string;
  friction_source: string;
  metric_value: number;
  metric_label: string;
  reversal_date: string;
  reversal_action: string;
  reversal_source: string;
}

export function getIncidents(): Incident[] {
  const csvPath = path.join(process.cwd(), "data", "incidents.csv");
  const fileContent = fs.readFileSync(csvPath, "utf-8");

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as Array<Record<string, string>>;

  return records.map((record) => ({
    id: record.id,
    company_name: record.company_name,
    industry: record.industry,
    cut_date: record.cut_date,
    cut_action: record.cut_action,
    cut_source: record.cut_source,
    friction_date: record.friction_date,
    friction_action: record.friction_action,
    friction_source: record.friction_source,
    metric_value: parseFloat(record.metric_value),
    metric_label: record.metric_label,
    reversal_date: record.reversal_date,
    reversal_action: record.reversal_action,
    reversal_source: record.reversal_source,
  }));
}
