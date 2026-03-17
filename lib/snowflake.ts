const SNOWFLAKE_HOST = "slalom-snowflake_ilabs_emergepr.snowflakecomputing.com";
const API_URL = `https://${SNOWFLAKE_HOST}/api/v2/statements`;

interface SnowflakeResponse {
  data: string[][];
  resultSetMetaData: {
    rowType: { name: string }[];
  };
  statementHandle: string;
  code: string;
  message: string;
}

async function execute(sql: string, bindings?: Record<string, { type: string; value: string }>): Promise<SnowflakeResponse> {
  const pat = process.env.SNOWFLAKE_PAT || "";

  const body: Record<string, unknown> = {
    statement: sql,
    warehouse: process.env.SNOWFLAKE_WAREHOUSE || "MYWAREHOUSE",
    database: "DAMPIERMIKE",
    schema: "PUBLIC",
  };

  if (bindings) {
    body.bindings = bindings;
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${pat}`,
      "X-Snowflake-Authorization-Token-Type": "PROGRAMMATIC_ACCESS_TOKEN",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Snowflake API error ${res.status}: ${text}`);
  }

  return res.json();
}

export async function query<T>(sql: string, binds?: string[]): Promise<T[]> {
  let bindings: Record<string, { type: string; value: string }> | undefined;
  if (binds && binds.length > 0) {
    bindings = {};
    binds.forEach((val, i) => {
      bindings![String(i + 1)] = { type: "TEXT", value: val };
    });
  }

  const response = await execute(sql, bindings);
  const columns = response.resultSetMetaData.rowType.map((col) => col.name);

  return (response.data || []).map((row) => {
    const obj: Record<string, string> = {};
    columns.forEach((col, i) => {
      obj[col] = row[i];
    });
    return obj as T;
  });
}
