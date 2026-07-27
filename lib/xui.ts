type XuiApiResponse<T> = {
  success: boolean;
  msg?: string;
  obj?: T;
};

export type XuiClient = {
  id?: string;
  email?: string;
  flow?: string;
  limitIp?: number;
  totalGB?: number;
  expiryTime?: number;
  enable?: boolean;
  tgId?: number | string;
  subId?: string;
  reset?: number;
};

type XuiInboundSettings = {
  clients?: XuiClient[];
};

export type XuiInbound = {
  id: number;
  up: number;
  down: number;
  total: number;
  remark: string;
  enable: boolean;
  expiryTime: number;
  listen: string;
  port: number;
  protocol: string;
  settings: string | XuiInboundSettings;
  streamSettings: string;
  sniffing: string;
  tag: string;
};

export type CreateVlessClientInput = {
  inboundId: number;
  email: string;
  expiryTime?: number;
  totalBytes?: number;
  limitIp?: number;
};

export type CreatedVlessClient = {
  inboundId: number;
  uuid: string;
  email: string;
  subId: string;
  expiryTime: number;
  totalBytes: number;
};

function getXuiConfig() {
  const url = process.env.XUI_URL;
  const basePath = process.env.XUI_BASE_PATH;
  const apiToken = process.env.XUI_API_TOKEN;

  if (!url) {
    throw new Error("XUI_URL is missing");
  }

  if (!basePath) {
    throw new Error("XUI_BASE_PATH is missing");
  }

  if (!apiToken) {
    throw new Error("XUI_API_TOKEN is missing");
  }

  const normalizedUrl = url.replace(/\/+$/, "");
  const normalizedBasePath = `/${basePath.replace(/^\/+|\/+$/g, "")}`;

  return {
    apiUrl: `${normalizedUrl}${normalizedBasePath}/panel/api`,
    apiToken,
  };
}

export async function xuiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<XuiApiResponse<T>> {
  const { apiUrl, apiToken } = getXuiConfig();

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  const response = await fetch(`${apiUrl}${normalizedPath}`, {
    ...init,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      ...init.headers,
    },
    cache: "no-store",
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(
      `3X-UI API error ${response.status}: ${
        responseText || response.statusText
      }`,
    );
  }

  let data: XuiApiResponse<T>;

  try {
    data = JSON.parse(responseText) as XuiApiResponse<T>;
  } catch {
    throw new Error(
      `3X-UI returned invalid JSON: ${responseText.slice(0, 300)}`,
    );
  }

  if (!data.success) {
    throw new Error(data.msg || "3X-UI request failed");
  }

  return data;
}

export async function getXuiInbounds(): Promise<XuiInbound[]> {
  const result = await xuiRequest<XuiInbound[]>("/inbounds/list");

  return result.obj ?? [];
}

function parseInboundClients(inbound: XuiInbound): XuiClient[] {
  let settings: XuiInboundSettings;

  if (typeof inbound.settings === "string") {
    try {
      settings = JSON.parse(inbound.settings) as XuiInboundSettings;
    } catch {
      console.error(
        `Invalid settings for inbound ${inbound.id}:`,
        inbound.settings,
      );

      throw new Error(
        `Invalid settings JSON for 3X-UI inbound ${inbound.id}`,
      );
    }
  } else {
    settings = inbound.settings;
  }

  return Array.isArray(settings.clients) ? settings.clients : [];
}

export async function findXuiClientByEmail(
  inboundId: number,
  email: string,
): Promise<XuiClient | null> {
  const inbounds = await getXuiInbounds();

  const inbound = inbounds.find((item) => item.id === inboundId);

  if (!inbound) {
    throw new Error(`3X-UI inbound ${inboundId} was not found`);
  }

  const normalizedEmail = email.trim().toLowerCase();

  return (
    parseInboundClients(inbound).find(
      (client) =>
        client.email?.trim().toLowerCase() === normalizedEmail,
    ) ?? null
  );
}

export async function createVlessClient(
  input: CreateVlessClientInput,
): Promise<CreatedVlessClient> {
  const email = input.email.trim();
  const expiryTime = input.expiryTime ?? 0;
  const totalBytes = input.totalBytes ?? 0;

  await xuiRequest<unknown>("/clients/add", {
    method: "POST",
    body: JSON.stringify({
      client: {
        email,
        totalGB: totalBytes,
        expiryTime,
        tgId: 0,
        limitIp: input.limitIp ?? 1,
        enable: true,
      },
      inboundIds: [input.inboundId],
    }),
  });

  const createdClient = await findXuiClientByEmail(
    input.inboundId,
    email,
  );

  if (!createdClient) {
    throw new Error(
      `Client ${email} was created, but could not be found in inbound ${input.inboundId}`,
    );
  }

  if (!createdClient.id) {
    throw new Error(
      `Client ${email} does not have a UUID in 3X-UI`,
    );
  }

  return {
    inboundId: input.inboundId,
    uuid: createdClient.id,
    email: createdClient.email ?? email,
    subId: createdClient.subId ?? "",
    expiryTime: createdClient.expiryTime ?? expiryTime,
    totalBytes: createdClient.totalGB ?? totalBytes,
  };
}