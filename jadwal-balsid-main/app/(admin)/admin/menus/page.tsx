'use client';

import { useState, useEffect } from 'react';
import {
    FiPlus,
    FiEdit2,
    FiTrash2,
    FiSave,
    FiX,
    FiRefreshCw,
    FiGrid,
    FiHome,
    FiUsers,
    FiStar,
    FiMessageSquare,
    FiSettings,
    FiImage,
    FiDollarSign,
} from 'react-icons/fi';
import {
    getVenues,
    createVenue,
    updateVenue,
    deleteVenue,
    getFacilities,
    createFacility,
    updateFacility,
    deleteFacility,
    getTestimonials,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial,
    seedDefaultCMSData,
    VenueData,
    FacilityData,
    TestimonialData,
} from '@/lib/cms-actions';

// Icon options for facilities
const facilityIcons = [
    { value: 'FiWifi', label: 'WiFi' },
    { value: 'FaSnowflake', label: 'AC' },
    { value: 'FiMonitor', label: 'Monitor' },
    { value: 'FiHeadphones', label: 'Sound' },
    { value: 'FaParking', label: 'Parkir' },
    { value: 'FaRestroom', label: 'Toilet' },
    { value: 'FaMosque', label: 'Musholla' },
    { value: 'FiCoffee', label: 'Catering' },
];

type TabType = 'venues' | 'facilities' | 'testimonials';

interface Venue extends VenueData {
    id: string;
}

interface Facility extends FacilityData {
    id: string;
}

interface Testimonial extends TestimonialData {
    id: string;
}

export default function CMSPage() {
    const [activeTab, setActiveTab] = useState<TabType>('venues');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Data states
    const [venues, setVenues] = useState<Venue[]>([]);
    const [facilities, setFacilities] = useState<Facility[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

    // Modal states
    const [showVenueModal, setShowVenueModal] = useState(false);
    const [showFacilityModal, setShowFacilityModal] = useState(false);
    const [showTestimonialModal, setShowTestimonialModal] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState<{ type: string; id: string } | null>(null);

    // Edit states
    const [editingVenue, setEditingVenue] = useState<Venue | null>(null);
    const [editingFacility, setEditingFacility] = useState<Facility | null>(null);
    const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

    // Form states
    const [venueForm, setVenueForm] = useState<VenueData>({
        name: '',
        capacity: '',
        size: '',
        image: '/images/venue-hero.png',
        price: '',
        features: [],
        isPopular: false,
        isActive: true,
        order: 0,
    });

    const [facilityForm, setFacilityForm] = useState<FacilityData>({
        icon: 'FiWifi',
        label: '',
        description: '',
        isActive: true,
        order: 0,
    });

    const [testimonialForm, setTestimonialForm] = useState<TestimonialData>({
        name: '',
        role: '',
        comment: '',
        rating: 5,
        isActive: true,
        order: 0,
    });

    const [newFeature, setNewFeature] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        const [venuesRes, facilitiesRes, testimonialsRes] = await Promise.all([
            getVenues(),
            getFacilities(),
            getTestimonials(),
        ]);

        if (venuesRes.success && venuesRes.data) setVenues(venuesRes.data as Venue[]);
        if (facilitiesRes.success && facilitiesRes.data) setFacilities(facilitiesRes.data as Facility[]);
        if (testimonialsRes.success && testimonialsRes.data) setTestimonials(testimonialsRes.data as Testimonial[]);

        setLoading(false);
    };

    const handleSeedDefault = async () => {
        setLoading(true);
        await seedDefaultCMSData();
        await loadData();
    };

    // Venue handlers
    const handleOpenVenueModal = (venue?: Venue) => {
        if (venue) {
            setEditingVenue(venue);
            setVenueForm({
                name: venue.name,
                capacity: venue.capacity,
                size: venue.size,
                image: venue.image,
                price: venue.price,
                features: venue.features,
                isPopular: venue.isPopular,
                isActive: venue.isActive,
                order: venue.order,
            });
        } else {
            setEditingVenue(null);
            setVenueForm({
                name: '',
                capacity: '',
                size: '',
                image: '/images/venue-hero.png',
                price: '',
                features: [],
                isPopular: false,
                isActive: true,
                order: venues.length + 1,
            });
        }
        setShowVenueModal(true);
    };

    const handleSaveVenue = async () => {
        setSaving(true);
        try {
            if (editingVenue) {
                await updateVenue(editingVenue.id, venueForm);
            } else {
                await createVenue(venueForm);
            }
            await loadData();
            setShowVenueModal(false);
            setEditingVenue(null);
        } catch (error) {
            console.error('Error saving venue:', error);
        }
        setSaving(false);
    };

    const addFeature = () => {
        if (newFeature.trim()) {
            setVenueForm({ ...venueForm, features: [...venueForm.features, newFeature.trim()] });
            setNewFeature('');
        }
    };

    const removeFeature = (index: number) => {
        setVenueForm({
            ...venueForm,
            features: venueForm.features.filter((_, i) => i !== index),
        });
    };

    // Facility handlers
    const handleOpenFacilityModal = (facility?: Facility) => {
        if (facility) {
            setEditingFacility(facility);
            setFacilityForm({
                icon: facility.icon,
                label: facility.label,
                description: facility.description,
                isActive: facility.isActive,
                order: facility.order,
            });
        } else {
            setEditingFacility(null);
            setFacilityForm({
                icon: 'FiWifi',
                label: '',
                description: '',
                isActive: true,
                order: facilities.length + 1,
            });
        }
        setShowFacilityModal(true);
    };

    const handleSaveFacility = async () => {
        setSaving(true);
        try {
            if (editingFacility) {
                await updateFacility(editingFacility.id, facilityForm);
            } else {
                await createFacility(facilityForm);
            }
            await loadData();
            setShowFacilityModal(false);
            setEditingFacility(null);
        } catch (error) {
            console.error('Error saving facility:', error);
        }
        setSaving(false);
    };

    // Testimonial handlers
    const handleOpenTestimonialModal = (testimonial?: Testimonial) => {
        if (testimonial) {
            setEditingTestimonial(testimonial);
            setTestimonialForm({
                name: testimonial.name,
                role: testimonial.role,
                comment: testimonial.comment,
                rating: testimonial.rating,
                isActive: testimonial.isActive,
                order: testimonial.order,
            });
        } else {
            setEditingTestimonial(null);
            setTestimonialForm({
                name: '',
                role: '',
                comment: '',
                rating: 5,
                isActive: true,
                order: testimonials.length + 1,
            });
        }
        setShowTestimonialModal(true);
    };

    const handleSaveTestimonial = async () => {
        setSaving(true);
        try {
            if (editingTestimonial) {
                await updateTestimonial(editingTestimonial.id, testimonialForm);
            } else {
                await createTestimonial(testimonialForm);
            }
            await loadData();
            setShowTestimonialModal(false);
            setEditingTestimonial(null);
        } catch (error) {
            console.error('Error saving testimonial:', error);
        }
        setSaving(false);
    };

    // Delete handler
    const handleDelete = async () => {
        if (!deleteConfirm) return;

        try {
            if (deleteConfirm.type === 'venue') {
                await deleteVenue(deleteConfirm.id);
            } else if (deleteConfirm.type === 'facility') {
                await deleteFacility(deleteConfirm.id);
            } else if (deleteConfirm.type === 'testimonial') {
                await deleteTestimonial(deleteConfirm.id);
            }
            await loadData();
        } catch (error) {
            console.error('Error deleting:', error);
        }
        setDeleteConfirm(null);
    };

    const tabs = [
        { id: 'venues' as TabType, label: 'Ruangan', icon: FiHome, count: venues.length },
        { id: 'facilities' as TabType, label: 'Fasilitas', icon: FiGrid, count: facilities.length },
        { id: 'testimonials' as TabType, label: 'Testimoni', icon: FiMessageSquare, count: testimonials.length },
    ];

    const hasNoData = venues.length === 0 && facilities.length === 0 && testimonials.length === 0;

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Kelola Konten Website</h1>
                    <p className="text-gray-400">Kelola ruangan, fasilitas, dan testimoni yang tampil di halaman depan</p>
                </div>
                {hasNoData && !loading && (
                    <button
                        onClick={handleSeedDefault}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <FiRefreshCw />
                        Muat Data Default
                    </button>
                )}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === tab.id
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                        <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.id ? 'bg-white/20' : 'bg-white/10'
                            }`}>
                            {tab.count}
                        </span>
                    </button>
                ))}
            </div>

            {/* Content */}
            {loading ? (
                <div className="glass-card p-12 flex justify-center">
                    <FiRefreshCw className="animate-spin text-4xl text-purple-400" />
                </div>
            ) : (
                <>
                    {/* Venues Tab */}
                    {activeTab === 'venues' && (
                        <div className="space-y-4">
                            <div className="flex justify-end">
                                <button
                                    onClick={() => handleOpenVenueModal()}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <FiPlus />
                                    Tambah Ruangan
                                </button>
                            </div>

                            {venues.length === 0 ? (
                                <div className="glass-card p-12 text-center">
                                    <FiHome className="mx-auto text-6xl text-gray-600 mb-4" />
                                    <p className="text-gray-400">Belum ada data ruangan</p>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {venues.map((venue) => (
                                        <div key={venue.id} className="glass-card overflow-hidden">
                                            <div className="aspect-video bg-gray-800 relative">
                                                <img
                                                    src={venue.image}
                                                    alt={venue.name}
                                                    className="w-full h-full object-cover"
                                                />
                                                {venue.isPopular && (
                                                    <span className="absolute top-2 right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                                        Popular
                                                    </span>
                                                )}
                                                {!venue.isActive && (
                                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                        <span className="text-gray-300 font-medium">Nonaktif</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-4">
                                                <h3 className="text-lg font-bold text-white mb-2">{venue.name}</h3>
                                                <div className="flex gap-3 text-sm text-gray-400 mb-3">
                                                    <span className="flex items-center gap-1">
                                                        <FiUsers size={14} />
                                                        {venue.capacity}
                                                    </span>
                                                    <span>{venue.size}</span>
                                                </div>
                                                <div className="flex flex-wrap gap-1 mb-3">
                                                    {venue.features.map((f, i) => (
                                                        <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded">
                                                            {f}
                                                        </span>
                                                    ))}
                                                </div>
                                                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                                                    <span className="text-purple-400 font-bold">{venue.price}</span>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleOpenVenueModal(venue)}
                                                            className="p-2 hover:bg-white/10 rounded-lg text-blue-400"
                                                        >
                                                            <FiEdit2 size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => setDeleteConfirm({ type: 'venue', id: venue.id })}
                                                            className="p-2 hover:bg-white/10 rounded-lg text-red-400"
                                                        >
                                                            <FiTrash2 size={18} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Facilities Tab */}
                    {activeTab === 'facilities' && (
                        <div className="space-y-4">
                            <div className="flex justify-end">
                                <button
                                    onClick={() => handleOpenFacilityModal()}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <FiPlus />
                                    Tambah Fasilitas
                                </button>
                            </div>

                            {facilities.length === 0 ? (
                                <div className="glass-card p-12 text-center">
                                    <FiGrid className="mx-auto text-6xl text-gray-600 mb-4" />
                                    <p className="text-gray-400">Belum ada data fasilitas</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {facilities.map((facility) => (
                                        <div
                                            key={facility.id}
                                            className={`glass-card text-center ${!facility.isActive ? 'opacity-50' : ''}`}
                                        >
                                            <div className="w-12 h-12 bg-purple-500/20 rounded-xl mx-auto mb-3 flex items-center justify-center">
                                                <FiGrid className="text-purple-400" size={24} />
                                            </div>
                                            <h4 className="font-bold text-white mb-1">{facility.label}</h4>
                                            <p className="text-sm text-gray-400 mb-3">{facility.description}</p>
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    onClick={() => handleOpenFacilityModal(facility)}
                                                    className="p-2 hover:bg-white/10 rounded-lg text-blue-400"
                                                >
                                                    <FiEdit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirm({ type: 'facility', id: facility.id })}
                                                    className="p-2 hover:bg-white/10 rounded-lg text-red-400"
                                                >
                                                    <FiTrash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Testimonials Tab */}
                    {activeTab === 'testimonials' && (
                        <div className="space-y-4">
                            <div className="flex justify-end">
                                <button
                                    onClick={() => handleOpenTestimonialModal()}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <FiPlus />
                                    Tambah Testimoni
                                </button>
                            </div>

                            {testimonials.length === 0 ? (
                                <div className="glass-card p-12 text-center">
                                    <FiMessageSquare className="mx-auto text-6xl text-gray-600 mb-4" />
                                    <p className="text-gray-400">Belum ada data testimoni</p>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {testimonials.map((testimonial) => (
                                        <div
                                            key={testimonial.id}
                                            className={`glass-card ${!testimonial.isActive ? 'opacity-50' : ''}`}
                                        >
                                            <div className="flex gap-1 mb-4">
                                                {[...Array(5)].map((_, i) => (
                                                    <FiStar
                                                        key={i}
                                                        className={`w-4 h-4 ${i < testimonial.rating
                                                                ? 'text-yellow-400 fill-yellow-400'
                                                                : 'text-gray-600'
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                            <p className="text-gray-300 mb-4 italic">&quot;{testimonial.comment}&quot;</p>
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                                                    {testimonial.name.charAt(0)}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium text-white">{testimonial.name}</p>
                                                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                                                </div>
                                                <div className="flex gap-1">
                                                    <button
                                                        onClick={() => handleOpenTestimonialModal(testimonial)}
                                                        className="p-2 hover:bg-white/10 rounded-lg text-blue-400"
                                                    >
                                                        <FiEdit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteConfirm({ type: 'testimonial', id: testimonial.id })}
                                                        className="p-2 hover:bg-white/10 rounded-lg text-red-400"
                                                    >
                                                        <FiTrash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            {/* Venue Modal */}
            {showVenueModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="glass-card w-full max-w-lg my-8 animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">
                                {editingVenue ? 'Edit Ruangan' : 'Tambah Ruangan'}
                            </h2>
                            <button
                                onClick={() => setShowVenueModal(false)}
                                className="p-2 hover:bg-white/10 rounded-lg"
                            >
                                <FiX className="text-gray-400" />
                            </button>
                        </div>

                        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Nama Ruangan</label>
                                <input
                                    type="text"
                                    value={venueForm.name}
                                    onChange={(e) => setVenueForm({ ...venueForm, name: e.target.value })}
                                    className="input-field"
                                    placeholder="Grand Ballroom"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Kapasitas</label>
                                    <input
                                        type="text"
                                        value={venueForm.capacity}
                                        onChange={(e) => setVenueForm({ ...venueForm, capacity: e.target.value })}
                                        className="input-field"
                                        placeholder="500 orang"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Ukuran</label>
                                    <input
                                        type="text"
                                        value={venueForm.size}
                                        onChange={(e) => setVenueForm({ ...venueForm, size: e.target.value })}
                                        className="input-field"
                                        placeholder="800 m²"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Harga</label>
                                <input
                                    type="text"
                                    value={venueForm.price}
                                    onChange={(e) => setVenueForm({ ...venueForm, price: e.target.value })}
                                    className="input-field"
                                    placeholder="Rp 15 Juta"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">URL Gambar</label>
                                <input
                                    type="text"
                                    value={venueForm.image}
                                    onChange={(e) => setVenueForm({ ...venueForm, image: e.target.value })}
                                    className="input-field"
                                    placeholder="/images/venue-hero.png"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Fitur</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={newFeature}
                                        onChange={(e) => setNewFeature(e.target.value)}
                                        className="input-field flex-1"
                                        placeholder="Tambah fitur..."
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                                    />
                                    <button
                                        type="button"
                                        onClick={addFeature}
                                        className="btn-secondary px-4"
                                    >
                                        <FiPlus />
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {venueForm.features.map((f, i) => (
                                        <span
                                            key={i}
                                            className="flex items-center gap-1 bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-sm"
                                        >
                                            {f}
                                            <button onClick={() => removeFeature(i)} className="hover:text-red-400">
                                                <FiX size={14} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={venueForm.isPopular}
                                        onChange={(e) => setVenueForm({ ...venueForm, isPopular: e.target.checked })}
                                        className="w-4 h-4 rounded"
                                    />
                                    <span className="text-sm text-gray-300">Popular</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={venueForm.isActive}
                                        onChange={(e) => setVenueForm({ ...venueForm, isActive: e.target.checked })}
                                        className="w-4 h-4 rounded"
                                    />
                                    <span className="text-sm text-gray-300">Aktif</span>
                                </label>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
                            <button
                                onClick={() => setShowVenueModal(false)}
                                className="btn-secondary flex-1"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleSaveVenue}
                                disabled={saving}
                                className="btn-primary flex-1 flex items-center justify-center gap-2"
                            >
                                {saving ? <FiRefreshCw className="animate-spin" /> : <FiSave />}
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Facility Modal */}
            {showFacilityModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="glass-card w-full max-w-md animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">
                                {editingFacility ? 'Edit Fasilitas' : 'Tambah Fasilitas'}
                            </h2>
                            <button
                                onClick={() => setShowFacilityModal(false)}
                                className="p-2 hover:bg-white/10 rounded-lg"
                            >
                                <FiX className="text-gray-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Icon</label>
                                <select
                                    value={facilityForm.icon}
                                    onChange={(e) => setFacilityForm({ ...facilityForm, icon: e.target.value })}
                                    className="input-field"
                                >
                                    {facilityIcons.map((icon) => (
                                        <option key={icon.value} value={icon.value}>
                                            {icon.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Label</label>
                                <input
                                    type="text"
                                    value={facilityForm.label}
                                    onChange={(e) => setFacilityForm({ ...facilityForm, label: e.target.value })}
                                    className="input-field"
                                    placeholder="WiFi Gratis"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Deskripsi</label>
                                <input
                                    type="text"
                                    value={facilityForm.description}
                                    onChange={(e) => setFacilityForm({ ...facilityForm, description: e.target.value })}
                                    className="input-field"
                                    placeholder="Internet cepat"
                                />
                            </div>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={facilityForm.isActive}
                                    onChange={(e) => setFacilityForm({ ...facilityForm, isActive: e.target.checked })}
                                    className="w-4 h-4 rounded"
                                />
                                <span className="text-sm text-gray-300">Aktif</span>
                            </label>
                        </div>

                        <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
                            <button
                                onClick={() => setShowFacilityModal(false)}
                                className="btn-secondary flex-1"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleSaveFacility}
                                disabled={saving}
                                className="btn-primary flex-1 flex items-center justify-center gap-2"
                            >
                                {saving ? <FiRefreshCw className="animate-spin" /> : <FiSave />}
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Testimonial Modal */}
            {showTestimonialModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="glass-card w-full max-w-md animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">
                                {editingTestimonial ? 'Edit Testimoni' : 'Tambah Testimoni'}
                            </h2>
                            <button
                                onClick={() => setShowTestimonialModal(false)}
                                className="p-2 hover:bg-white/10 rounded-lg"
                            >
                                <FiX className="text-gray-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Nama</label>
                                <input
                                    type="text"
                                    value={testimonialForm.name}
                                    onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                                    className="input-field"
                                    placeholder="Dr. Ahmad Rizal"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Jabatan/Peran</label>
                                <input
                                    type="text"
                                    value={testimonialForm.role}
                                    onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                                    className="input-field"
                                    placeholder="Dekan Fakultas Teknik"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Komentar</label>
                                <textarea
                                    value={testimonialForm.comment}
                                    onChange={(e) => setTestimonialForm({ ...testimonialForm, comment: e.target.value })}
                                    className="input-field min-h-[100px]"
                                    placeholder="Fasilitas lengkap dan pelayanan sangat profesional..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setTestimonialForm({ ...testimonialForm, rating: star })}
                                            className="p-1"
                                        >
                                            <FiStar
                                                className={`w-6 h-6 ${star <= testimonialForm.rating
                                                        ? 'text-yellow-400 fill-yellow-400'
                                                        : 'text-gray-600'
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={testimonialForm.isActive}
                                    onChange={(e) => setTestimonialForm({ ...testimonialForm, isActive: e.target.checked })}
                                    className="w-4 h-4 rounded"
                                />
                                <span className="text-sm text-gray-300">Aktif</span>
                            </label>
                        </div>

                        <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
                            <button
                                onClick={() => setShowTestimonialModal(false)}
                                className="btn-secondary flex-1"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleSaveTestimonial}
                                disabled={saving}
                                className="btn-primary flex-1 flex items-center justify-center gap-2"
                            >
                                {saving ? <FiRefreshCw className="animate-spin" /> : <FiSave />}
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="glass-card w-full max-w-md animate-fade-in">
                        <h3 className="text-xl font-bold text-white mb-4">Konfirmasi Hapus</h3>
                        <p className="text-gray-400 mb-6">
                            Apakah Anda yakin ingin menghapus item ini? Tindakan ini tidak dapat dibatalkan.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="btn-secondary flex-1"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleDelete}
                                className="btn-danger flex-1"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
