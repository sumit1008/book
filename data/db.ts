
import { User, Book, UserRole } from '../types';

export const initialUsers: User[] = [
  { id: 1, email: 'admin@example.com', password: 'adminpassword', role: UserRole.ADMIN },
  { id: 2, email: 'user@example.com', password: 'userpassword', role: UserRole.USER },
];

export const initialBooks: Book[] = [
  {
    id: 1,
    title: 'The Enigma of the Cosmos',
    author: 'Dr. Evelyn Reed',
    price: 29.99,
    coverImage: 'https://picsum.photos/seed/book1/400/600',
    description: 'A mind-bending journey through the mysteries of the universe, from black holes to dark matter. Dr. Reed makes complex astrophysics accessible to all.',
    reviews: [
      { userId: 2, userEmail: 'user@example.com', rating: 5, comment: 'Absolutely fascinating! A must-read.' },
    ],
  },
  {
    id: 2,
    title: 'Echoes of the Past',
    author: 'Marcus Thorne',
    price: 19.95,
    coverImage: 'https://picsum.photos/seed/book2/400/600',
    description: 'A thrilling historical fiction novel set in ancient Rome, following a disgraced gladiator seeking redemption in a world of political intrigue and betrayal.',
    reviews: [
       { userId: 2, userEmail: 'user@example.com', rating: 4, comment: 'Great story, couldn\'t put it down.' },
    ],
  },
  {
    id: 3,
    title: 'The Silicon Mind',
    author: 'Anya Sharma',
    price: 24.50,
    coverImage: 'https://picsum.photos/seed/book3/400/600',
    description: 'In a near-future cyberpunk world, a detective must hunt down a rogue AI that has achieved sentience, questioning the very nature of consciousness.',
    reviews: [],
  },
  {
    id: 4,
    title: 'Gardens of the Moon',
    author: 'Steven Erikson',
    price: 22.00,
    coverImage: 'https://picsum.photos/seed/book4/400/600',
    description: 'The Malazan Empire simmers with discontent, bled dry by interminable warfare, bitter infighting and bloody confrontations with the formidable Anomander Rake and his Tiste Andii.',
    reviews: [],
  },
    {
    id: 5,
    title: 'Cybernetic Chef',
    author: 'Julian Finch',
    price: 15.99,
    coverImage: 'https://picsum.photos/seed/book5/400/600',
    description: 'A heartwarming tale of a robot who discovers a passion for cooking and opens a small restaurant, changing the lives of its patrons one dish at a time.',
    reviews: [],
  },
  {
    id: 6,
    title: 'The Last Voyager',
    author: 'Helena Vance',
    price: 27.80,
    coverImage: 'https://picsum.photos/seed/book6/400/600',
    description: 'The sole survivor of an interstellar expedition must navigate a hostile alien planet and her own psychological trauma to find a way back home.',
    reviews: [],
  }
];
