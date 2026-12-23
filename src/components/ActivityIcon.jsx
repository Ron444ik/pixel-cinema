import { BsDisplayFill } from 'react-icons/bs'
import {
  FaDiceFive, FaFilm, FaGamepad, FaGift, FaMicrophoneAlt, FaMoon, FaPizzaSlice, FaUsers,
} from 'react-icons/fa'

const icons = {
  screen: BsDisplayFill,
  cinema: FaFilm,
  games: FaGamepad,
  karaoke: FaMicrophoneAlt,
  dice: FaDiceFive,
  pizza: FaPizzaSlice,
  party: FaGift,
  night: FaMoon,
  team: FaUsers,
}

export function ActivityIcon({ name }) {
  const Icon = icons[name]
  return Icon ? <Icon aria-hidden="true" focusable="false" /> : null
}
