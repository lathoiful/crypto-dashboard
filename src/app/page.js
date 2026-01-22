"use client"

import { useEffect, useState } from "react"
import { ArrowUp, ArrowDown } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

async function getCrypto() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1"
  )
  if (!res.ok) throw new Error("Fetch error")
  return res.json()
}

export default function Page() {
  const [data, setData] = useState([])
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState("desc")

  useEffect(() => {
    getCrypto().then(setData)
  }, [])

  function sortBy(key) {
    const dir = sortKey === key && sortDir === "desc" ? "asc" : "desc"
    setSortKey(key)
    setSortDir(dir)

    const sorted = [...data].sort((a, b) => {
      const aVal = a[key] ?? 0
      const bVal = b[key] ?? 0
      return dir === "asc" ? aVal - bVal : bVal - aVal
    })

    setData(sorted)
  }

  function SortIcon({ column }) {
    if (sortKey !== column) return null
    return sortDir === "asc" ? (
      <ArrowUp className="inline ml-1 h-4 w-4" />
    ) : (
      <ArrowDown className="inline ml-1 h-4 w-4" />
    )
  }

  return (
    <div className="p-6 overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Gambar</TableHead>
            <TableHead>Symbol</TableHead>
            <TableHead>Nama</TableHead>

            <TableHead
              className="cursor-pointer select-none"
              onClick={() => sortBy("current_price")}
            >
              Harga <SortIcon column="current_price" />
            </TableHead>

            <TableHead
              className="cursor-pointer select-none"
              onClick={() => sortBy("market_cap")}
            >
              Market Cap <SortIcon column="market_cap" />
            </TableHead>

            <TableHead
              className="cursor-pointer select-none"
              onClick={() => sortBy("market_cap_rank")}
            >
              Rank <SortIcon column="market_cap_rank" />
            </TableHead>

            <TableHead
              className="cursor-pointer select-none"
              onClick={() => sortBy("total_volume")}
            >
              Volume <SortIcon column="total_volume" />
            </TableHead>

            <TableHead
              className="cursor-pointer select-none"
              onClick={() => sortBy("total_supply")}
            >
              Total Supply <SortIcon column="total_supply" />
            </TableHead>

            <TableHead
              className="cursor-pointer select-none"
              onClick={() => sortBy("max_supply")}
            >
              Max Supply <SortIcon column="max_supply" />
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((c) => (
            <TableRow key={c.id}>
              <TableCell>
                <img src={c.image} alt={c.name} className="w-6 h-6" />
              </TableCell>
              <TableCell>{c.symbol.toUpperCase()}</TableCell>
              <TableCell
                className="max-w-[160px] truncate"
                title={c.name}
              >
                {c.name}
              </TableCell>
              <TableCell>${c.current_price}</TableCell>
              <TableCell>${c.market_cap?.toLocaleString()}</TableCell>
              <TableCell>{c.market_cap_rank}</TableCell>
              <TableCell>${c.total_volume?.toLocaleString()}</TableCell>
              <TableCell>{c.total_supply?.toLocaleString()}</TableCell>
              <TableCell>{c.max_supply?.toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Crypto Dashboard by Lahoiful Ikhsan. Data by CoinGecko.
      </div>
    </div>
  )
}
