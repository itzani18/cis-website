/**
 * Stock photography served by the Unsplash image CDN, which resizes and
 * converts to WebP/AVIF. Replace these when CIS has its own photographs.
 */
const photo = (id, alt, position) => ({ id, alt, position })

export const images = {
  workstation: photo('1498050108023-c5249f4df085', 'Laptop and external monitor on a bright white office desk'),
  office: photo('1504384308090-c894fdcc538d', 'Open-plan office with rows of computer workstations'),
  serverAisle: photo('1573164713988-8665fc963095', 'Technician with a laptop standing beside a row of server racks', '70% 50%'),
  repair: photo('1563770660941-20978e870e26', 'Hands repairing an electronic circuit board with a screwdriver'),
  network: photo('1544197150-b99a580bb7a8', 'Blue and grey network cables plugged into a rack-mounted switch'),
  printer: photo('1650094980833-7373de26feb6', 'White multifunction laser printer on an office cabinet'),
  servers: photo('1695668548342-c0c1ad479aee', 'Server rack with neatly routed network cabling'),
  mouse: photo('1527864550417-7fd91fc51a46', 'Wireless computer mouse on a white surface'),
  software: photo('1573164713714-d95e436ab8d6', 'Person using a laptop computer at a white table'),
  harddisk: photo('1597852074816-d933c7d2b988', 'Open hard disk drive showing the platter and read arm'),
  circuit: photo('1518770660439-4636190af475', 'Macro view of components on a computer circuit board'),
  brightOffice: photo('1497215728101-856f4ea42174', 'Laptop on a long desk beside tall windows in a bright office'),
  desk: photo('1580894894513-541e068a3e2b', 'Desk seen from above with a laptop and two monitors in use'),
  cardFitting: photo('1604754742629-3e5728249d73', 'Technician fitting a graphics card into a desktop computer'),
  benchRepair: photo('1626501244050-ad05a356bb27', 'Repairer at a workbench testing computer parts'),
  laptopRepair: photo('1654593114209-d915f46be333', 'Hands repairing an opened laptop with fine tools'),
  serverRepair: photo('1753964724380-2c5ae02512a8', 'Technician repairing a server under a work lamp'),
  openTower: photo('1591238372338-22d30c883a86', 'Desktop computer tower opened on a table'),
  deskPrinter: photo('1612815154858-60aa4c59eaa6', 'All-in-one printer on a table'),
  rackCheck: photo('1785682117394-4c8d27afc12a', 'Technician checking a server rack with a handheld tester'),
  rackHands: photo('1783419231367-89bd75443ad7', 'Hand adjusting equipment in a server rack'),
}
