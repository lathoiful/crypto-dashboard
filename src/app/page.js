import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// 🔹 GET API
async function getCrypto() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?" +
      "vs_currency=usd&order=market_cap_desc&per_page=250&page=1",
    { cache: "no-store" }
  )

  if (!res.ok) throw new Error("Gagal fetch data")

  return res.json()
}


export default async function Page() {
  const data = await getCrypto()

  return (
    
  )
}
