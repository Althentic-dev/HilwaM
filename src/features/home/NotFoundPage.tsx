import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/ui/States'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'

export function NotFoundPage() {
  return (
    <div>
      <PageHeader
        title="Halaman tidak ditemukan"
        description="Alamat yang kamu buka tidak tersedia. Mungkin tautannya salah atau halaman sudah dipindahkan."
      />
      <EmptyState
        icon="compass"
        title="404 — Tersesat sebentar"
        description="Tenang, kamu bisa kembali ke peta perjalanan belajar."
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild>
              <Link to="/belajar">Kembali ke peta belajar</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Beranda</Link>
            </Button>
          </div>
        }
      />
    </div>
  )
}
