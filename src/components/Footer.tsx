import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {profile.fullName} · ありがとう · Obrigado
    </footer>
  )
}
