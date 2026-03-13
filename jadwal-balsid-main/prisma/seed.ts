import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcrypt-ts';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@umm.ac.id' },
    update: {},
    create: {
      name: 'Administrator',
      email: 'admin@umm.ac.id',
      password: hashSync('admin123', 10),
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create Regular User
  const user = await prisma.user.upsert({
    where: { email: 'user@umm.ac.id' },
    update: {},
    create: {
      name: 'User Balai Sidang',
      email: 'user@umm.ac.id',
      password: hashSync('user123', 10),
      role: 'USER',
    },
  });
  console.log('✅ Regular user created:', user.email);

  // Create Sample Schedules
  const schedules = [
    {
      instansi: 'PT. Teknologi Indonesia',
      tarif: 5000000,
      startDate: new Date('2025-12-20'),
      endDate: new Date('2025-12-21'),
      status: 'confirmed',
      createdById: admin.id,
    },
    {
      instansi: 'Universitas Muhammadiyah Makassar',
      tarif: 3500000,
      startDate: new Date('2025-12-25'),
      endDate: new Date('2025-12-26'),
      status: 'pending',
      createdById: admin.id,
    },
    {
      instansi: 'Dinas Pendidikan Sulsel',
      tarif: 7500000,
      startDate: new Date('2026-01-05'),
      endDate: new Date('2026-01-07'),
      status: 'confirmed',
      createdById: admin.id,
    },
    {
      instansi: 'Bank Sulselbar',
      tarif: 4000000,
      startDate: new Date('2026-01-10'),
      endDate: new Date('2026-01-10'),
      status: 'pending',
      createdById: admin.id,
    },
  ];

  for (const schedule of schedules) {
    await prisma.schedule.create({ data: schedule });
  }
  console.log('✅ Sample schedules created:', schedules.length);

  // Create Site Settings
  const siteSettings = [
    { key: 'hero_title', value: 'Balai Sidang Muktamar', label: 'Hero Title', category: 'hero' },
    { key: 'hero_subtitle', value: 'Gedung Serbaguna Universitas Muhammadiyah Makassar', label: 'Hero Subtitle', category: 'hero' },
    { key: 'contact_email', value: 'info@balsid-umm.ac.id', label: 'Contact Email', category: 'contact' },
    { key: 'contact_phone', value: '+62 812-3456-7890', label: 'Contact Phone', category: 'contact' },
    { key: 'contact_address', value: 'Jl. Sultan Alauddin No. 259, Makassar', label: 'Address', category: 'contact' },
  ];

  for (const setting of siteSettings) {
    await prisma.siteSettings.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }
  console.log('✅ Site settings created');

  // Create Venues
  const venues = [
    {
      name: 'Main Hall',
      capacity: '2000 Orang',
      size: '1000 m²',
      image: '/images/venue-main.jpg',
      price: 'Rp 15.000.000',
      features: JSON.stringify(['Full AC', 'Sound System 10.000 Watt', 'Panggung 12x8m', 'Videotron']),
      isPopular: true,
      order: 1,
    },
    {
      name: 'Meeting Room VIP',
      capacity: '50 Orang',
      size: '100 m²',
      image: '/images/venue-vip.jpg',
      price: 'Rp 2.500.000',
      features: JSON.stringify(['AC', 'Projector', 'Whiteboard', 'Sound System Portable']),
      isPopular: false,
      order: 2,
    },
  ];

  for (const venue of venues) {
    await prisma.venue.create({ data: venue });
  }
  console.log('✅ Venues created');

  // Create Facilities
  const facilities = [
    { icon: 'FaWifi', label: 'Free WiFi', description: 'High speed internet access up to 100Mbps', order: 1 },
    { icon: 'FaParking', label: 'Luas Parkir', description: 'Area parkir luas menampung 500 mobil', order: 2 },
    { icon: 'FaMosque', label: 'Musholla', description: 'Tersedia musholla yang bersih dan nyaman', order: 3 },
    { icon: 'FaUtensils', label: 'Kantin', description: 'Area kantin dengan berbagai pilihan makanan', order: 4 },
  ];

  for (const facility of facilities) {
    await prisma.facility.create({ data: facility });
  }
  console.log('✅ Facilities created');

  // Create Testimonials
  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'Event Organizer',
      comment: 'Fasilitas sangat lengkap dan pelayanan sangat memuaskan. Acara kami berjalan lancar.',
      rating: 5,
      order: 1,
    },
    {
      name: 'Siti Aminah',
      role: 'Pengantin',
      comment: 'Gedungnya megah dan bersih. Sangat cocok untuk acara resepsi pernikahan.',
      rating: 5,
      order: 2,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }
  console.log('✅ Testimonials created');

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
