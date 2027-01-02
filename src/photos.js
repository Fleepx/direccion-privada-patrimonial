const photoUrl = (photo, width) => `https://images.unsplash.com/${photo}?auto=format&fit=max&w=${width}&q=75`

export const photos = {
  memberships: 'photo-1620652891275-832e7149f7c3',
  services: 'photo-1661446562470-56b6b71c18df',
  about: 'photo-1600566753190-17f0baa2a6c3',
  contact: 'photo-1725940889849-563633569163',
  facade: 'photo-1757359056339-22968344cce6',
  key: 'photo-1750614335370-fa6e54d970db',
  hall: 'photo-1774199679021-db3b421867c3',
  founder: 'photo-1733348137468-90b917d2ebf1',
  handyman: 'photo-1646640381839-02748ae8ddf0',
  legal: 'photo-1758703317915-10e085f42bc1',
  notFound: 'photo-1516562618495-ad1ff1a273f9',
}

export const photoSources = (photo, widths = [800, 1280, 1920, 2560]) => ({
  src: photoUrl(photo, 1280),
  srcSet: widths.map((width) => `${photoUrl(photo, width)} ${width}w`).join(', '),
})
