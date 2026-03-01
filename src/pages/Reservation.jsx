import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, Phone, User, MessageSquare, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import PageTransition from '../components/PageTransition';
import restaurant from '../data/restaurant.json';

const TIMES = [
    '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
];

const initialForm = {
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    message: '',
};

export default function Reservation() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const today = new Date().toISOString().split('T')[0];

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required';
        if (!form.phone.trim()) e.phone = 'Phone number is required';
        if (!form.date) e.date = 'Please select a date';
        else if (form.date < today) e.date = 'Date cannot be in the past';
        if (!form.time) e.time = 'Please select a time slot';
        if (!form.guests) e.guests = 'Number of guests is required';
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
        if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const e2 = validate();
        if (Object.keys(e2).length) {
            setErrors(e2);
            return;
        }
        setSubmitted(true);
    };

    const inputCls = (field) =>
        `w-full bg-brand-black/40 border rounded-xl px-4 py-3 text-brand-cream placeholder-brand-cream/30 focus:outline-none focus:ring-2 transition-all text-sm ${errors[field]
            ? 'border-red-500/70 focus:ring-red-500/30'
            : 'border-brand-gold/20 focus:border-brand-gold/50 focus:ring-brand-gold/20'
        }`;

    const labelCls = 'block text-brand-cream/70 text-xs font-semibold tracking-wider uppercase mb-2';

    return (
        <PageTransition>
            <title>Reserve a Table — {restaurant.name}</title>

            {/* Page Header */}
            <div className="pt-32 pb-16 bg-brand-brown/40 border-b border-brand-gold/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeader
                        subtitle="Book a Table"
                        title="Make a Reservation"
                        description="Reserve your table in advance and enjoy a seamless, unforgettable dining experience."
                    />
                </div>
            </div>

            <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <AnimatePresence mode="wait">
                    {submitted ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-16"
                        >
                            <div className="w-20 h-20 bg-green-500/10 border-2 border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-10 h-10 text-green-400" />
                            </div>
                            <h2 className="font-heading text-3xl font-bold text-brand-cream mb-3">
                                Reservation Confirmed!
                            </h2>
                            <p className="text-brand-cream/60 mb-2">
                                Thank you, <strong className="text-brand-gold">{form.name}</strong>! We've received your request for
                            </p>
                            <p className="text-brand-cream/80 font-semibold mb-1">
                                {new Date(form.date + 'T00:00:00').toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {form.time}
                            </p>
                            <p className="text-brand-cream/60 text-sm mb-2">Party of {form.guests}</p>
                            <p className="text-brand-cream/50 text-sm flex items-center justify-center gap-1">
                                We'll confirm via <span className="text-brand-gold font-medium">{form.phone}</span>
                            </p>
                            <div className="mt-8 flex gap-4 justify-center flex-wrap">
                                <Button onClick={() => { setSubmitted(false); setForm(initialForm); }} variant="outline">
                                    Make Another Reservation
                                </Button>
                                <Button to="/" variant="primary">
                                    Back to Home
                                </Button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.form
                            key="form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            onSubmit={handleSubmit}
                            className="bg-brand-brown/30 border border-brand-gold/10 rounded-2xl p-6 sm:p-8 space-y-6"
                        >
                            {/* Name + Phone */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelCls}>
                                        <User className="inline w-3.5 h-3.5 mr-1" /> Full Name
                                    </label>
                                    <input
                                        name="name"
                                        type="text"
                                        placeholder="e.g. Adaeze Okafor"
                                        value={form.name}
                                        onChange={handleChange}
                                        className={inputCls('name')}
                                    />
                                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className={labelCls}>
                                        <Phone className="inline w-3.5 h-3.5 mr-1" /> Phone Number
                                    </label>
                                    <input
                                        name="phone"
                                        type="tel"
                                        placeholder="e.g. 0803 456 7890"
                                        value={form.phone}
                                        onChange={handleChange}
                                        className={inputCls('phone')}
                                    />
                                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                                </div>
                            </div>

                            {/* Date + Time */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelCls}>
                                        <Calendar className="inline w-3.5 h-3.5 mr-1" /> Date
                                    </label>
                                    <input
                                        name="date"
                                        type="date"
                                        min={today}
                                        value={form.date}
                                        onChange={handleChange}
                                        className={inputCls('date') + ' [color-scheme:dark]'}
                                    />
                                    {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                                </div>
                                <div>
                                    <label className={labelCls}>
                                        <Clock className="inline w-3.5 h-3.5 mr-1" /> Time Slot
                                    </label>
                                    <select
                                        name="time"
                                        value={form.time}
                                        onChange={handleChange}
                                        className={inputCls('time') + ' [color-scheme:dark]'}
                                    >
                                        <option value="">Select a time</option>
                                        {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                    {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                                </div>
                            </div>

                            {/* Guests */}
                            <div>
                                <label className={labelCls}>
                                    <Users className="inline w-3.5 h-3.5 mr-1" /> Number of Guests
                                </label>
                                <select
                                    name="guests"
                                    value={form.guests}
                                    onChange={handleChange}
                                    className={inputCls('guests') + ' [color-scheme:dark]'}
                                >
                                    <option value="">Select guests</option>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                                        <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                                    ))}
                                    <option value="10+">10+ guests (please call us)</option>
                                </select>
                                {errors.guests && <p className="text-red-400 text-xs mt-1">{errors.guests}</p>}
                            </div>

                            {/* Message */}
                            <div>
                                <label className={labelCls}>
                                    <MessageSquare className="inline w-3.5 h-3.5 mr-1" /> Special Requests (Optional)
                                </label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    placeholder="Any dietary requirements, allergies, special occasion details..."
                                    value={form.message}
                                    onChange={handleChange}
                                    className={inputCls('message') + ' resize-none'}
                                />
                            </div>

                            <Button type="submit" size="lg" className="w-full">
                                Confirm Reservation
                            </Button>

                            <p className="text-brand-cream/30 text-xs text-center">
                                We'll call you on {form.phone || 'your number'} to confirm within 2 hours.
                            </p>
                        </motion.form>
                    )}
                </AnimatePresence>
            </section>
        </PageTransition>
    );
}
