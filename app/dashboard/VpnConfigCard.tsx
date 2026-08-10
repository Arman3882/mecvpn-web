"use client";

import { FormEvent, useEffect, useState } from "react";

type Device = {
  id: string;
  name: string;
  platform: string | null;
  inboundId: number;
  expiresAt: string | null;
  createdAt: string;

  serverId?: string | null;

  server?: {
    id: string;
    name: string;
    country: string;
    city: string | null;
    flag: string | null;
  } | null;
};

type DevicesResponse = {
  success: true;
  subscription: {
    id: string;
    status: string;
    plan: string;
    expiresAt: string | null;
  } | null;
  devices: Device[];
  deviceCount: number;
  deviceLimit: number;
};

type CreateDeviceResponse = {
  success: true;
  message: string;
  device: Device;
  server: {
    id: string;
    name: string;
    country: string;
    city: string | null;
    flag: string | null;
  };
  deviceCount: number;
  deviceLimit: number;
};

type UpdateDeviceResponse = {
  success: true;
  message: string;
  locationChanged: boolean;
  oldClientDeleted?: boolean;
  device: Device;
  server?: {
    id: string;
    name: string;
    country: string;
    city: string | null;
    flag: string | null;
  };
};

type Location = {
  country: string;
  flag: string | null;
  cities: string[];
  serverCount: number;
  ping: number | null;
  load: number | null;
};

type LocationsResponse = {
  success: true;
  locations: Location[];
};

type ConfigResponse = {
  success: true;
  config: string;
  qrCode: string;
  subscriptionUrl: string | null;
  server: {
    name: string;
    country: string;
    city: string | null;
    host: string;
    port: number;
  };
  device: {
    id: string;
    name: string;
    platform: string | null;
  };
};

type ErrorResponse = {
  success?: false;
  error?: string;
};

const PLATFORM_OPTIONS = [
  "Android",
  "iPhone",
  "Windows",
  "macOS",
  "Linux",
];

function formatDate(value: string | null) {
  if (!value) {
    return "Без ограничения";
  }

  return new Date(value).toLocaleDateString("ru-RU");
}

function getErrorMessage(
  data: ErrorResponse,
  fallback: string,
) {
  return data.error?.trim() || fallback;
}

export default function VpnConfigCard() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [deviceLimit, setDeviceLimit] = useState(0);

  const [selectedDeviceId, setSelectedDeviceId] =
    useState<string>("");

  const [configData, setConfigData] =
    useState<ConfigResponse | null>(null);

  const [deviceName, setDeviceName] = useState("");
  const [platform, setPlatform] = useState("Android");

  const [locations, setLocations] = useState<Location[]>([]);
  const [country, setCountry] = useState("");

  const [changeCountry, setChangeCountry] = useState("");
  const [isChangingLocation, setIsChangingLocation] =
    useState(false);

  const [isDevicesLoading, setIsDevicesLoading] =
    useState(true);

  const [isLocationsLoading, setIsLocationsLoading] =
    useState(true);

  const [isCreating, setIsCreating] = useState(false);

  const [isConfigLoading, setIsConfigLoading] =
    useState(false);

  const [copiedField, setCopiedField] = useState<
    "config" | "subscription" | null
  >(null);

  const [error, setError] = useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const selectedDevice =
    devices.find(
      (device) => device.id === selectedDeviceId,
    ) ?? null;

  const deviceCount = devices.length;

  const canAddDevice =
    deviceLimit > 0 && deviceCount < deviceLimit;

  useEffect(() => {
    void loadDevices();
    void loadLocations();
  }, []);

  useEffect(() => {
    if (!selectedDevice?.server?.country) {
      setChangeCountry("");
      return;
    }

    setChangeCountry(selectedDevice.server.country);
  }, [
    selectedDeviceId,
    selectedDevice?.server?.country,
  ]);

  async function loadDevices(
    preferredDeviceId?: string,
  ) {
    setIsDevicesLoading(true);

    try {
      const response = await fetch("/api/devices", {
        method: "GET",
        cache: "no-store",
      });

      const data = (await response.json()) as
        | DevicesResponse
        | ErrorResponse;

      if (
        !response.ok ||
        !("success" in data) ||
        !data.success
      ) {
        throw new Error(
          getErrorMessage(
            data as ErrorResponse,
            "Не удалось загрузить устройства",
          ),
        );
      }

      setDevices(data.devices);
      setDeviceLimit(data.deviceLimit);

      const preferredDeviceExists =
        preferredDeviceId &&
        data.devices.some(
          (device) =>
            device.id === preferredDeviceId,
        );

      if (preferredDeviceExists) {
        setSelectedDeviceId(preferredDeviceId);
      } else if (
        !selectedDeviceId ||
        !data.devices.some(
          (device) =>
            device.id === selectedDeviceId,
        )
      ) {
        setSelectedDeviceId(
          data.devices[0]?.id ?? "",
        );
      }
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Не удалось загрузить устройства",
      );
    } finally {
      setIsDevicesLoading(false);
    }
  }

  async function loadLocations() {
    setIsLocationsLoading(true);

    try {
      const response = await fetch("/api/locations", {
        method: "GET",
        cache: "no-store",
      });

      const data = (await response.json()) as
        | LocationsResponse
        | ErrorResponse;

      if (
        !response.ok ||
        !("success" in data) ||
        !data.success
      ) {
        throw new Error(
          getErrorMessage(
            data as ErrorResponse,
            "Не удалось загрузить VPN-локации",
          ),
        );
      }

      setLocations(data.locations);

      if (data.locations.length === 0) {
        setCountry("");
        return;
      }

      setCountry((currentCountry) => {
        if (
          currentCountry &&
          data.locations.some(
            (location) =>
              location.country === currentCountry,
          )
        ) {
          return currentCountry;
        }

        return data.locations[0].country;
      });
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Не удалось загрузить VPN-локации",
      );
    } finally {
      setIsLocationsLoading(false);
    }
  }

  async function handleCreateDevice(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const normalizedName = deviceName.trim();

    if (!normalizedName) {
      setError("Укажите название устройства");
      return;
    }

    if (!country) {
      setError("Выберите VPN-локацию");
      return;
    }

    if (!canAddDevice) {
      setError(
        "Достигнут лимит устройств по тарифу",
      );
      return;
    }

    setIsCreating(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/devices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: normalizedName,
          platform,
          country,
        }),
      });

      const data = (await response.json()) as
        | CreateDeviceResponse
        | ErrorResponse;

      if (
        !response.ok ||
        !("success" in data) ||
        !data.success
      ) {
        throw new Error(
          getErrorMessage(
            data as ErrorResponse,
            "Не удалось добавить устройство",
          ),
        );
      }

      setDeviceName("");
      setConfigData(null);
      setCopiedField(null);

      const serverLocation = [
        data.server.flag,
        data.server.country,
        data.server.city,
      ]
        .filter(Boolean)
        .join(" ");

      setSuccessMessage(
        serverLocation
          ? `Устройство успешно добавлено — ${serverLocation}`
          : "Устройство успешно добавлено",
      );

      await loadDevices(data.device.id);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Не удалось добавить устройство",
      );
    } finally {
      setIsCreating(false);
    }
  }

  async function handleChangeLocation() {
    if (!selectedDevice) {
      setError("Сначала выберите устройство");
      return;
    }

    if (!selectedDevice.server) {
      setError(
        "У текущего устройства не определена VPN-локация",
      );
      return;
    }

    if (!changeCountry) {
      setError("Выберите новую VPN-локацию");
      return;
    }

    if (
      changeCountry.toLowerCase() ===
      selectedDevice.server.country.toLowerCase()
    ) {
      setError(
        "Выберите локацию, отличную от текущей",
      );
      return;
    }

    setIsChangingLocation(true);
    setError(null);
    setSuccessMessage(null);
    setConfigData(null);
    setCopiedField(null);

    try {
      const response = await fetch(
        `/api/devices/${encodeURIComponent(
          selectedDevice.id,
        )}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: selectedDevice.name,
            platform: selectedDevice.platform ?? "",
            country: changeCountry,
          }),
        },
      );

      const data = (await response.json()) as
        | UpdateDeviceResponse
        | ErrorResponse;

      if (
        !response.ok ||
        !("success" in data) ||
        !data.success
      ) {
        throw new Error(
          getErrorMessage(
            data as ErrorResponse,
            "Не удалось сменить VPN-локацию",
          ),
        );
      }

      await loadDevices(selectedDevice.id);

      setSuccessMessage(data.message);

      if (data.server?.country) {
        setChangeCountry(data.server.country);
      }
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Не удалось сменить VPN-локацию",
      );
    } finally {
      setIsChangingLocation(false);
    }
  }

  async function handleGetConfig() {
    if (!selectedDeviceId) {
      setError("Сначала выберите устройство");
      return;
    }

    setIsConfigLoading(true);
    setError(null);
    setSuccessMessage(null);
    setCopiedField(null);

    try {
      const query = new URLSearchParams({
        deviceId: selectedDeviceId,
      });

      const response = await fetch(
        `/api/subscription/config?${query.toString()}`,
        {
          method: "GET",
          cache: "no-store",
        },
      );

      const data = (await response.json()) as
        | ConfigResponse
        | ErrorResponse;

      if (
        !response.ok ||
        !("success" in data) ||
        !data.success
      ) {
        throw new Error(
          getErrorMessage(
            data as ErrorResponse,
            "Не удалось получить конфигурацию",
          ),
        );
      }

      if (
        data.device.id !== selectedDeviceId
      ) {
        throw new Error(
          "Сервер вернул конфигурацию другого устройства",
        );
      }

      setConfigData(data);
    } catch (caughtError) {
      setConfigData(null);

      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Не удалось получить конфигурацию",
      );
    } finally {
      setIsConfigLoading(false);
    }
  }

  async function copyText(
    value: string,
    field: "config" | "subscription",
  ) {
    setError(null);

    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);

      window.setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch {
      setError("Не удалось скопировать текст");
    }
  }

  function downloadConfig() {
    if (!configData) {
      return;
    }

    const blob = new Blob([configData.config], {
      type: "text/plain;charset=utf-8",
    });

    const downloadUrl =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    const safeDeviceName =
      configData.device.name
        .toLowerCase()
        .replace(/[^a-z0-9а-яё]+/gi, "-")
        .replace(/^-+|-+$/g, "");

    link.href = downloadUrl;

    link.download = `mecvpn-${
      safeDeviceName || "config"
    }.txt`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(downloadUrl);
  }

  function openInApp() {
    if (!configData) {
      return;
    }

    window.location.href = configData.config;
  }

  function handleSelectDevice(
    deviceId: string,
  ) {
    const device = devices.find(
      (item) => item.id === deviceId,
    );

    setSelectedDeviceId(deviceId);
    setChangeCountry(
      device?.server?.country ?? "",
    );
    setConfigData(null);
    setCopiedField(null);
    setError(null);
    setSuccessMessage(null);
  }

  return (
    <div className="mt-6 space-y-6">
      <section className="rounded-3xl border border-emerald-400/15 bg-[#07111c]/85 p-5 shadow-[0_0_35px_rgba(16,185,129,0.045)] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400/80">
              Devices
            </p>
            <h3 className="mt-2 text-xl font-black">
              Мои устройства
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Использовано {deviceCount} из {deviceLimit}
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${
              canAddDevice
                ? "border-emerald-400/25 bg-emerald-400/[0.08] text-emerald-300"
                : "border-amber-400/20 bg-amber-400/[0.07] text-amber-300"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                canAddDevice ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            {canAddDevice
              ? "Можно добавить устройство"
              : "Лимит достигнут"}
          </span>
        </div>

        {isDevicesLoading ? (
          <div className="mt-5 rounded-2xl border border-white/[0.06] bg-black/20 p-5 text-sm text-gray-400">
            Загружаем устройства...
          </div>
        ) : devices.length > 0 ? (
          <div className="mt-5 grid gap-3">
            {devices.map((device) => {
              const isSelected =
                device.id === selectedDeviceId;

              return (
                <button
                  key={device.id}
                  type="button"
                  onClick={() =>
                    handleSelectDevice(device.id)
                  }
                  className={`group w-full rounded-2xl border p-4 text-left transition duration-200 sm:p-5 ${
                    isSelected
                      ? "border-emerald-400/45 bg-emerald-400/[0.06] shadow-[0_0_25px_rgba(16,185,129,0.06)]"
                      : "border-white/[0.07] bg-[#08111d]/80 hover:border-emerald-400/25 hover:bg-emerald-400/[0.025]"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.05] text-lg">
                        {device.platform === "iPhone"
                          ? "◉"
                          : device.platform === "Android"
                            ? "◆"
                            : "▣"}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-white">
                            {device.name}
                          </p>
                          {isSelected ? (
                            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                              Selected
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1 text-sm text-gray-500">
                          {device.platform ??
                            "Платформа не указана"}
                        </p>

                        {device.server ? (
                          <p className="mt-2 text-sm font-medium text-emerald-300">
                            {device.server.flag
                              ? `${device.server.flag} `
                              : ""}
                            {device.server.country}
                            {device.server.city
                              ? ` · ${device.server.city}`
                              : ""}
                          </p>
                        ) : (
                          <p className="mt-2 text-sm text-amber-300">
                            Локация не определена
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 text-sm text-gray-500 sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
                        Действует до
                      </p>
                      <p className="mt-1 font-medium text-gray-300">
                        {formatDate(device.expiresAt)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-white/[0.08] bg-black/15 px-5 py-8 text-center">
            <p className="font-semibold text-gray-300">
              Устройств пока нет
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Добавьте первое устройство ниже.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-emerald-400/15 bg-[#07111c]/85 p-5 shadow-[0_0_35px_rgba(16,185,129,0.04)] sm:p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400/80">
            New device
          </p>
          <h3 className="mt-2 text-xl font-black">
            Добавить устройство
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-500">
            Для каждого устройства создаётся отдельная VPN-конфигурация. Выберите платформу и VPN-локацию.
          </p>
        </div>

        <form
          onSubmit={handleCreateDevice}
          className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_180px_260px_auto]"
        >
          <div>
            <label
              htmlFor="device-name"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Название
            </label>
            <input
              id="device-name"
              type="text"
              value={deviceName}
              onChange={(event) =>
                setDeviceName(event.target.value)
              }
              maxLength={60}
              disabled={!canAddDevice || isCreating}
              placeholder="Например, MacBook"
              className="w-full rounded-xl border border-white/[0.09] bg-[#030a10]/80 px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-400/55 focus:shadow-[0_0_0_3px_rgba(52,211,153,0.05)] disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div>
            <label
              htmlFor="device-platform"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Платформа
            </label>
            <select
              id="device-platform"
              value={platform}
              onChange={(event) =>
                setPlatform(event.target.value)
              }
              disabled={!canAddDevice || isCreating}
              className="w-full rounded-xl border border-white/[0.09] bg-[#030a10]/80 px-4 py-3 text-white outline-none transition focus:border-emerald-400/55 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {PLATFORM_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="device-country"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              VPN-локация
            </label>
            <select
              id="device-country"
              value={country}
              onChange={(event) =>
                setCountry(event.target.value)
              }
              disabled={
                !canAddDevice ||
                isCreating ||
                isLocationsLoading ||
                locations.length === 0
              }
              className="w-full rounded-xl border border-white/[0.09] bg-[#030a10]/80 px-4 py-3 text-white outline-none transition focus:border-emerald-400/55 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLocationsLoading ? (
                <option value="">Загрузка...</option>
              ) : locations.length === 0 ? (
                <option value="">
                  Нет доступных локаций
                </option>
              ) : (
                locations.map((location) => (
                  <option
                    key={location.country}
                    value={location.country}
                  >
                    {location.flag
                      ? `${location.flag} `
                      : ""}
                    {location.country}
                    {location.cities.length > 0
                      ? ` — ${location.cities.join(", ")}`
                      : ""}
                    {location.serverCount > 1
                      ? ` (${location.serverCount} серв.)`
                      : ""}
                  </option>
                ))
              )}
            </select>

            {!isLocationsLoading && country ? (
              <p className="mt-2 text-xs text-gray-500">
                {(() => {
                  const selectedLocation =
                    locations.find(
                      (location) =>
                        location.country === country,
                    );

                  if (!selectedLocation) {
                    return null;
                  }

                  const details: string[] = [];

                  if (selectedLocation.ping !== null) {
                    details.push(
                      `${selectedLocation.ping} ms`,
                    );
                  }

                  if (selectedLocation.load !== null) {
                    details.push(
                      `нагрузка ${selectedLocation.load}%`,
                    );
                  }

                  return details.length > 0
                    ? details.join(" · ")
                    : `${selectedLocation.serverCount} сервер(ов)`;
                })()}
              </p>
            ) : null}
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={
                !canAddDevice ||
                isCreating ||
                isLocationsLoading ||
                !country
              }
              className="w-full rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black shadow-[0_0_22px_rgba(16,255,180,0.28)] transition hover:bg-emerald-300 hover:shadow-[0_0_32px_rgba(16,255,180,0.42)] disabled:cursor-not-allowed disabled:opacity-50 xl:w-auto"
            >
              {isCreating ? "Добавляем..." : "Добавить"}
            </button>
          </div>
        </form>
      </section>

      {selectedDevice ? (
        <section className="rounded-3xl border border-emerald-400/15 bg-[#07111c]/85 p-5 shadow-[0_0_35px_rgba(16,185,129,0.04)] sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400/80">
                Connection
              </p>
              <h3 className="mt-2 text-xl font-black">
                Конфигурация
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Выбрано устройство: {selectedDevice.name}
              </p>

              {selectedDevice.server ? (
                <p className="mt-2 text-sm font-medium text-emerald-300">
                  {selectedDevice.server.flag
                    ? `${selectedDevice.server.flag} `
                    : ""}
                  {selectedDevice.server.country}
                  {selectedDevice.server.city
                    ? ` · ${selectedDevice.server.city}`
                    : ""}
                </p>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleGetConfig}
              disabled={isConfigLoading}
              className="rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black shadow-[0_0_22px_rgba(16,255,180,0.25)] transition hover:bg-emerald-300 hover:shadow-[0_0_32px_rgba(16,255,180,0.38)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isConfigLoading
                ? "Получаем..."
                : configData
                  ? "Обновить конфигурацию"
                  : "Получить конфигурацию"}
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#030a10]/55 p-4 sm:p-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex-1">
                <p className="font-bold text-white">
                  Сменить VPN-локацию
                </p>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500">
                  При смене локации будет создан новый VPN-клиент на выбранном сервере. Старый конфиг перестанет быть актуальным.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_auto] lg:min-w-[430px]">
                <div>
                  <label
                    htmlFor="change-device-country"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Новая локация
                  </label>
                  <select
                    id="change-device-country"
                    value={changeCountry}
                    onChange={(event) =>
                      setChangeCountry(event.target.value)
                    }
                    disabled={
                      isChangingLocation ||
                      isLocationsLoading ||
                      locations.length === 0
                    }
                    className="w-full rounded-xl border border-white/[0.09] bg-[#02070c] px-4 py-3 text-white outline-none transition focus:border-emerald-400/55 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isLocationsLoading ? (
                      <option value="">Загрузка...</option>
                    ) : locations.length === 0 ? (
                      <option value="">
                        Нет доступных локаций
                      </option>
                    ) : (
                      locations.map((location) => (
                        <option
                          key={location.country}
                          value={location.country}
                        >
                          {location.flag
                            ? `${location.flag} `
                            : ""}
                          {location.country}
                          {location.cities.length > 0
                            ? ` — ${location.cities.join(", ")}`
                            : ""}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleChangeLocation}
                    disabled={
                      isChangingLocation ||
                      isLocationsLoading ||
                      !selectedDevice.server ||
                      !changeCountry ||
                      changeCountry.toLowerCase() ===
                        selectedDevice.server.country.toLowerCase()
                    }
                    className="w-full rounded-xl border border-emerald-400/30 bg-emerald-400/[0.07] px-5 py-3 font-bold text-emerald-300 transition hover:border-emerald-300/50 hover:bg-emerald-400/[0.12] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    {isChangingLocation
                      ? "Переносим..."
                      : "Сменить локацию"}
                  </button>
                </div>
              </div>
            </div>

            {selectedDevice.server &&
            locations.filter(
              (location) =>
                location.country.toLowerCase() !==
                selectedDevice.server?.country.toLowerCase(),
            ).length === 0 ? (
              <p className="mt-3 text-sm text-gray-500">
                Сейчас доступна только текущая локация. Кнопка станет активной после добавления другой страны.
              </p>
            ) : null}
          </div>

          {configData ? (
            <div className="mt-6 space-y-6">
              <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                <div className="rounded-2xl border border-emerald-400/15 bg-white p-5 shadow-[0_0_28px_rgba(16,185,129,0.06)]">
                  <img
                    src={configData.qrCode}
                    alt={`QR-код для ${configData.device.name}`}
                    className="mx-auto aspect-square w-full max-w-[240px]"
                  />
                  <p className="mt-4 text-center text-sm font-medium text-slate-600">
                    Отсканируйте код в VPN-приложении
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/[0.07] bg-[#030a10]/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
                      Сервер
                    </p>
                    <p className="mt-2 font-bold text-white">
                      {configData.server.name}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {[
                        configData.server.country,
                        configData.server.city,
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-[#030a10]/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
                      VLESS-конфигурация
                    </p>
                    <div className="mt-3 max-h-40 overflow-auto rounded-xl border border-white/[0.06] bg-black/30 p-3">
                      <code className="whitespace-pre-wrap break-all text-xs text-gray-300">
                        {configData.config}
                      </code>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          configData.config,
                          "config",
                        )
                      }
                      className="rounded-xl bg-emerald-400 px-5 py-3 font-bold text-black transition hover:bg-emerald-300"
                    >
                      {copiedField === "config"
                        ? "Скопировано"
                        : "Скопировать"}
                    </button>

                    <button
                      type="button"
                      onClick={downloadConfig}
                      className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.04] px-5 py-3 font-bold text-emerald-300 transition hover:border-emerald-300/45 hover:bg-emerald-400/[0.08]"
                    >
                      Скачать .txt
                    </button>

                    <button
                      type="button"
                      onClick={openInApp}
                      className="rounded-xl border border-white/[0.09] bg-white/[0.025] px-5 py-3 font-bold text-gray-200 transition hover:border-emerald-400/25 hover:bg-emerald-400/[0.04] sm:col-span-2"
                    >
                      Открыть в приложении
                    </button>
                  </div>
                </div>
              </div>

              {configData.subscriptionUrl ? (
                <div className="rounded-2xl border border-white/[0.07] bg-[#030a10]/60 p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-bold text-white">
                        Ссылка подписки
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Для автоматического обновления конфигурации.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          configData.subscriptionUrl as string,
                          "subscription",
                        )
                      }
                      className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.05] px-4 py-2 text-sm font-bold text-emerald-300 transition hover:border-emerald-300/45 hover:bg-emerald-400/[0.09]"
                    >
                      {copiedField === "subscription"
                        ? "Скопировано"
                        : "Скопировать"}
                    </button>
                  </div>

                  <div className="mt-4 overflow-x-auto rounded-xl border border-white/[0.06] bg-black/30 p-3">
                    <code className="whitespace-pre-wrap break-all text-xs text-gray-300">
                      {configData.subscriptionUrl}
                    </code>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

      {successMessage ? (
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.08] p-4 text-sm font-medium text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.04)]">
          {successMessage}
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.08] p-4 text-sm font-medium text-red-300">
          {error}
        </div>
      ) : null}
    </div>
  );
}
