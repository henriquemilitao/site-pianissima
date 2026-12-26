import { redirect } from 'next/navigation'
import { escola } from '@/lib/escola'

// pianissima.com.br/app: endereço do app fácil de falar e de escrever num cartaz
export const GET = () => redirect(escola.app)
