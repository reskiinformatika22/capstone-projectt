'use server';

import { prisma } from './prisma';
import { revalidatePath } from 'next/cache';

// ==================== VENUE ACTIONS ====================

export interface VenueData {
  id?: string;
  name: string;
  capacity: string;
  size: string;
  image: string;
  price: string;
  features: string[];
  isPopular: boolean;
  isActive: boolean;
  order: number;
}

export async function getVenues() {
  try {
    const venues = await prisma.venue.findMany({
      orderBy: { order: 'asc' }
    });
    return {
      success: true,
      data: venues.map(v => ({
        ...v,
        features: JSON.parse(v.features) as string[]
      }))
    };
  } catch (error) {
    console.error('Error fetching venues:', error);
    return { success: false, error: 'Gagal memuat data ruangan' };
  }
}

export async function getActiveVenues() {
  try {
    const venues = await prisma.venue.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });
    return {
      success: true,
      data: venues.map(v => ({
        ...v,
        features: JSON.parse(v.features) as string[]
      }))
    };
  } catch (error) {
    console.error('Error fetching active venues:', error);
    return { success: false, error: 'Gagal memuat data ruangan' };
  }
}

export async function createVenue(data: VenueData) {
  try {
    const venue = await prisma.venue.create({
      data: {
        name: data.name,
        capacity: data.capacity,
        size: data.size,
        image: data.image,
        price: data.price,
        features: JSON.stringify(data.features),
        isPopular: data.isPopular,
        isActive: data.isActive,
        order: data.order,
      }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: venue };
  } catch (error) {
    console.error('Error creating venue:', error);
    return { success: false, error: 'Gagal membuat ruangan' };
  }
}

export async function updateVenue(id: string, data: Partial<VenueData>) {
  try {
    const venue = await prisma.venue.update({
      where: { id },
      data: {
        name: data.name,
        capacity: data.capacity,
        size: data.size,
        image: data.image,
        price: data.price,
        features: data.features ? JSON.stringify(data.features) : undefined,
        isPopular: data.isPopular,
        isActive: data.isActive,
        order: data.order,
      }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: venue };
  } catch (error) {
    console.error('Error updating venue:', error);
    return { success: false, error: 'Gagal mengupdate ruangan' };
  }
}

export async function deleteVenue(id: string) {
  try {
    await prisma.venue.delete({ where: { id } });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true };
  } catch (error) {
    console.error('Error deleting venue:', error);
    return { success: false, error: 'Gagal menghapus ruangan' };
  }
}

// ==================== FACILITY ACTIONS ====================

export interface FacilityData {
  id?: string;
  icon: string;
  label: string;
  description: string;
  isActive: boolean;
  order: number;
}

export async function getFacilities() {
  try {
    const facilities = await prisma.facility.findMany({
      orderBy: { order: 'asc' }
    });
    return { success: true, data: facilities };
  } catch (error) {
    console.error('Error fetching facilities:', error);
    return { success: false, error: 'Gagal memuat data fasilitas' };
  }
}

export async function getActiveFacilities() {
  try {
    const facilities = await prisma.facility.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });
    return { success: true, data: facilities };
  } catch (error) {
    console.error('Error fetching active facilities:', error);
    return { success: false, error: 'Gagal memuat data fasilitas' };
  }
}

export async function createFacility(data: FacilityData) {
  try {
    const facility = await prisma.facility.create({
      data: {
        icon: data.icon,
        label: data.label,
        description: data.description,
        isActive: data.isActive,
        order: data.order,
      }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: facility };
  } catch (error) {
    console.error('Error creating facility:', error);
    return { success: false, error: 'Gagal membuat fasilitas' };
  }
}

export async function updateFacility(id: string, data: Partial<FacilityData>) {
  try {
    const facility = await prisma.facility.update({
      where: { id },
      data: {
        icon: data.icon,
        label: data.label,
        description: data.description,
        isActive: data.isActive,
        order: data.order,
      }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: facility };
  } catch (error) {
    console.error('Error updating facility:', error);
    return { success: false, error: 'Gagal mengupdate fasilitas' };
  }
}

export async function deleteFacility(id: string) {
  try {
    await prisma.facility.delete({ where: { id } });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true };
  } catch (error) {
    console.error('Error deleting facility:', error);
    return { success: false, error: 'Gagal menghapus fasilitas' };
  }
}

// ==================== TESTIMONIAL ACTIONS ====================

export interface TestimonialData {
  id?: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  isActive: boolean;
  order: number;
}

export async function getTestimonials() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { order: 'asc' }
    });
    return { success: true, data: testimonials };
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return { success: false, error: 'Gagal memuat data testimoni' };
  }
}

export async function getActiveTestimonials() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });
    return { success: true, data: testimonials };
  } catch (error) {
    console.error('Error fetching active testimonials:', error);
    return { success: false, error: 'Gagal memuat data testimoni' };
  }
}

export async function createTestimonial(data: TestimonialData) {
  try {
    const testimonial = await prisma.testimonial.create({
      data: {
        name: data.name,
        role: data.role,
        comment: data.comment,
        rating: data.rating,
        isActive: data.isActive,
        order: data.order,
      }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: testimonial };
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return { success: false, error: 'Gagal membuat testimoni' };
  }
}

export async function updateTestimonial(id: string, data: Partial<TestimonialData>) {
  try {
    const testimonial = await prisma.testimonial.update({
      where: { id },
      data: {
        name: data.name,
        role: data.role,
        comment: data.comment,
        rating: data.rating,
        isActive: data.isActive,
        order: data.order,
      }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: testimonial };
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return { success: false, error: 'Gagal mengupdate testimoni' };
  }
}

export async function deleteTestimonial(id: string) {
  try {
    await prisma.testimonial.delete({ where: { id } });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true };
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return { success: false, error: 'Gagal menghapus testimoni' };
  }
}

// ==================== SITE SETTINGS ACTIONS ====================

export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSettings.findMany();
    const settingsMap = settings.reduce((acc, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {} as Record<string, string>);
    return { success: true, data: settingsMap };
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return { success: false, error: 'Gagal memuat pengaturan' };
  }
}

export async function getSiteSettingsByCategory(category: string) {
  try {
    const settings = await prisma.siteSettings.findMany({
      where: { category }
    });
    return { success: true, data: settings };
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return { success: false, error: 'Gagal memuat pengaturan' };
  }
}

export async function updateSiteSetting(key: string, value: string, label: string, category: string = 'general') {
  try {
    const setting = await prisma.siteSettings.upsert({
      where: { key },
      update: { value, label, category },
      create: { key, value, label, category }
    });
    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, data: setting };
  } catch (error) {
    console.error('Error updating site setting:', error);
    return { success: false, error: 'Gagal mengupdate pengaturan' };
  }
}

// ==================== SEED DEFAULT DATA ====================

export async function seedDefaultCMSData() {
  try {
    // Check if data already exists
    const venueCount = await prisma.venue.count();
    if (venueCount > 0) {
      return { success: true, message: 'Data sudah ada' };
    }

    // Seed Venues
    const defaultVenues = [
      {
        name: 'Grand Ballroom',
        capacity: '500 orang',
        size: '800 m²',
        image: '/images/venue-hero.png',
        price: 'Rp 15 Juta',
        features: JSON.stringify(['Panggung', 'Sound', 'LCD']),
        isPopular: true,
        isActive: true,
        order: 1
      },
      {
        name: 'Auditorium',
        capacity: '300 orang',
        size: '500 m²',
        image: '/images/venue-hall.png',
        price: 'Rp 10 Juta',
        features: JSON.stringify(['Kursi', 'Podium', 'Mic']),
        isPopular: false,
        isActive: true,
        order: 2
      },
      {
        name: 'Meeting Room',
        capacity: '50 orang',
        size: '100 m²',
        image: '/images/venue-meeting.png',
        price: 'Rp 3 Juta',
        features: JSON.stringify(['Meja', 'TV', 'WiFi']),
        isPopular: false,
        isActive: true,
        order: 3
      },
      {
        name: 'Garden Venue',
        capacity: '200 orang',
        size: 'Outdoor',
        image: '/images/venue-outdoor.png',
        price: 'Rp 8 Juta',
        features: JSON.stringify(['Tenda', 'Dekor', 'Light']),
        isPopular: false,
        isActive: true,
        order: 4
      },
    ];

    for (const venue of defaultVenues) {
      await prisma.venue.create({ data: venue });
    }

    // Seed Facilities
    const defaultFacilities = [
      { icon: 'FiWifi', label: 'WiFi Gratis', description: 'Internet cepat', isActive: true, order: 1 },
      { icon: 'FaSnowflake', label: 'AC Central', description: 'Ruangan sejuk', isActive: true, order: 2 },
      { icon: 'FiMonitor', label: 'Projector', description: 'Layar besar', isActive: true, order: 3 },
      { icon: 'FiHeadphones', label: 'Sound System', description: 'Audio pro', isActive: true, order: 4 },
      { icon: 'FaParking', label: 'Parkir', description: 'Luas & aman', isActive: true, order: 5 },
      { icon: 'FaRestroom', label: 'Toilet', description: 'Bersih', isActive: true, order: 6 },
      { icon: 'FaMosque', label: 'Musholla', description: 'Tempat ibadah', isActive: true, order: 7 },
      { icon: 'FiCoffee', label: 'Catering', description: 'Makanan*', isActive: true, order: 8 },
    ];

    for (const facility of defaultFacilities) {
      await prisma.facility.create({ data: facility });
    }

    // Seed Testimonials
    const defaultTestimonials = [
      {
        name: 'Dr. Ahmad Rizal',
        role: 'Dekan Fakultas Teknik',
        comment: 'Fasilitas lengkap dan pelayanan sangat profesional. Sangat cocok untuk seminar akademik.',
        rating: 5,
        isActive: true,
        order: 1
      },
      {
        name: 'Hj. Siti Aminah',
        role: 'Event Organizer',
        comment: 'Sudah berkali-kali menggunakan Balai Sidang Unismuh. Selalu puas dengan hasilnya.',
        rating: 5,
        isActive: true,
        order: 2
      },
      {
        name: 'Ir. Budi Santoso',
        role: 'Direktur PT. Maju Bersama',
        comment: 'Lokasi strategis, parkir luas, dan harga sangat kompetitif.',
        rating: 5,
        isActive: true,
        order: 3
      }
    ];

    for (const testimonial of defaultTestimonials) {
      await prisma.testimonial.create({ data: testimonial });
    }

    // Seed Site Settings
    const defaultSettings = [
      { key: 'hero_title', value: 'Balai Sidang', label: 'Judul Hero', category: 'hero' },
      { key: 'hero_subtitle', value: 'Unismuh Makassar', label: 'Subjudul Hero', category: 'hero' },
      { key: 'hero_description', value: 'Tempat ideal untuk seminar, konferensi, wedding, wisuda, dan berbagai acara dengan fasilitas modern.', label: 'Deskripsi Hero', category: 'hero' },
      { key: 'contact_address', value: 'Jl. Sultan Alauddin No. 259, Makassar', label: 'Alamat', category: 'contact' },
      { key: 'contact_phone', value: '+62 852-9999-2900', label: 'Telepon', category: 'contact' },
      { key: 'contact_email', value: 'balaisidang@unismuh.ac.id', label: 'Email', category: 'contact' },
      { key: 'contact_hours', value: 'Senin - Jumat: 08:00 - 16:00', label: 'Jam Operasional', category: 'contact' },
    ];

    for (const setting of defaultSettings) {
      await prisma.siteSettings.create({ data: setting });
    }

    revalidatePath('/');
    revalidatePath('/admin/cms');
    return { success: true, message: 'Data default berhasil dibuat' };
  } catch (error) {
    console.error('Error seeding CMS data:', error);
    return { success: false, error: 'Gagal membuat data default' };
  }
}
