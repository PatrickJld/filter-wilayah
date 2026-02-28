import {
  useLoaderData,
  useSearchParams,
} from "react-router-dom";
import {
  Earth,
  Map,
  Building2,
  MapPin,
  ChevronDown,
  Funnel,
} from "lucide-react";

// ================= TYPES =================

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  province_id: number;
  name: string;
};

type District = {
  id: number;
  regency_id: number;
  name: string;
};

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

// ================= LOADER =================

export async function loader(): Promise<LoaderData> {
  const res = await fetch("/data/indonesia_regions.json");
  if (!res.ok) {
    throw new Error("Failed to fetch regions data");
  }
  return res.json();
}

// ================= PAGE =================

export default function FilterPage() {
  const { provinces, regencies, districts } =
    useLoaderData() as LoaderData;

  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const filteredRegencies = provinceId
    ? regencies.filter(
        (r) => r.province_id === Number(provinceId)
      )
    : [];

  const filteredDistricts = regencyId
    ? districts.filter(
        (d) => d.regency_id === Number(regencyId)
      )
    : [];

  const selectedProvince = provinces.find(
    (p) => p.id === Number(provinceId)
  );

  const selectedRegency = regencies.find(
    (r) => r.id === Number(regencyId)
  );

  const selectedDistrict = districts.find(
    (d) => d.id === Number(districtId)
  );

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA]">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-[420px] bg-[#F9FAFB] border-r border-gray-200 px-10 py-12 flex flex-col">

        {/* Header */}
        <div className="flex items-center gap-4 mb-20">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
            <Earth className="text-blue-600" size={22} />
          </div>
          <h1 className="text-xl font-semibold text-gray-800">
            Frontend Assessment
          </h1>
        </div>

        <p className="text-xs tracking-[0.3em] text-gray-400 mb-14">
          FILTER WILAYAH
        </p>

        <div className="space-y-10 flex-1">

          {/* PROVINSI */}
          <Field
            label="PROVINSI"
            icon={<Map size={18} />}
            value={provinceId ?? ""}
            onChange={(e) =>
              setSearchParams({
                province: e.target.value,
              })
            }
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Field>

          {/* KOTA/KABUPATEN */}
          <Field
            label="KOTA/KABUPATEN"
            icon={<Building2 size={18} />}
            disabled={!provinceId}
            value={regencyId ?? ""}
            onChange={(e) =>
              setSearchParams({
                province: provinceId!,
                regency: e.target.value,
              })
            }
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {filteredRegencies.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </Field>

          {/* KECAMATAN */}
          <Field
            label="KECAMATAN"
            icon={<MapPin size={18} />}
            disabled={!regencyId}
            value={districtId ?? ""}
            onChange={(e) =>
              setSearchParams({
                province: provinceId!,
                regency: regencyId!,
                district: e.target.value,
              })
            }
          >
            <option value="">Pilih Kecamatan</option>
            {filteredDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Field>

          {/* RESET */}
          <button
            type="button"
            onClick={handleReset}
            className="w-full mt-10 flex items-center justify-center gap-3 border-2 border-blue-600 text-blue-600 py-4 rounded-3xl text-base font-semibold hover:bg-blue-50 transition"
          >
            <Funnel size={18} />
            RESET
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 bg-white">

        {/* ===== BREADCRUMB WRAPPER ===== */}
        <div className="px-20 py-16">

          <div className="text-gray-400 text-lg font-medium tracking-wide">
            <span>Indonesia</span>

            {selectedProvince && (
              <>
                <span className="mx-3">›</span>
                <span>{selectedProvince.name}</span>
              </>
            )}

            {selectedRegency && (
              <>
                <span className="mx-3">›</span>
                <span>{selectedRegency.name}</span>
              </>
            )}

            {selectedDistrict && (
              <>
                <span className="mx-3">›</span>
                <span className="text-blue-600 font-semibold">
                  {selectedDistrict.name}
                </span>
              </>
            )}
          </div>
        </div>

        {/* ===== GARIS ===== */}
        <div className="border-t border-gray-200"></div>

        {/* ===== CONTENT CENTER ===== */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center py-24 space-y-20">

          {selectedProvince && (
            <div>
              <p className="text-xs tracking-[0.35em] text-blue-400 mb-6">
                PROVINSI
              </p>
              <h2 className="text-7xl font-extrabold text-gray-900">
                {selectedProvince.name}
              </h2>
            </div>
          )}

          {selectedRegency && (
            <>
              <div className="text-gray-300 text-2xl">↓</div>

              <div>
                <p className="text-xs tracking-[0.35em] text-blue-400 mb-6">
                  KOTA / KABUPATEN
                </p>
                <h3 className="text-6xl font-bold text-gray-900">
                  {selectedRegency.name}
                </h3>
              </div>
            </>
          )}

          {selectedDistrict && (
            <>
              <div className="text-gray-300 text-2xl">↓</div>

              <div>
                <p className="text-xs tracking-[0.35em] text-blue-400 mb-6">
                  KECAMATAN
                </p>
                <h4 className="text-5xl font-semibold text-gray-900">
                  {selectedDistrict.name}
                </h4>
              </div>
            </>
          )}

        </div>

      </main>
    </div>
  );
}

/* ================= FIELD COMPONENT ================= */

type FieldProps = {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
} & React.SelectHTMLAttributes<HTMLSelectElement>;

function Field({ label, icon, children, ...props }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-500 mb-4 tracking-wide">
        {label}
      </label>

      <div className="relative">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>

        <select
          {...props}
          className="w-full appearance-none border border-gray-300 rounded-3xl px-14 py-4 text-base bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        >
          {children}
        </select>

        <ChevronDown
          size={18}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
      </div>
    </div>
  );
}