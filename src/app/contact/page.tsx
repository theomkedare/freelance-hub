import { Mail, MessageSquare, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Get in Touch
        </h1>
        <p className="text-base text-slate-600 max-w-xl mx-auto">
          Have a question about bookings, freelancer verification, or enterprise partnerships? Our support team is here to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2 text-center">
          <Mail className="w-6 h-6 text-indigo-600 mx-auto" />
          <h2 className="font-bold text-slate-900 text-sm">Email Support</h2>
          <p className="text-xs text-slate-500">support@freelancehub.local</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2 text-center">
          <MessageSquare className="w-6 h-6 text-emerald-600 mx-auto" />
          <h2 className="font-bold text-slate-900 text-sm">Community Moderation</h2>
          <p className="text-xs text-slate-500">safety@freelancehub.local</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2 text-center">
          <MapPin className="w-6 h-6 text-purple-600 mx-auto" />
          <h2 className="font-bold text-slate-900 text-sm">Operations</h2>
          <p className="text-xs text-slate-500">San Francisco & Remote Worldwide</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm max-w-2xl mx-auto space-y-6">
        <h2 className="text-lg font-bold text-slate-900">Send us a direct message</h2>
        <form className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input id="name" name="name" label="Your Name" placeholder="Jane Doe" required />
            <Input id="email" name="email" type="email" label="Your Email" placeholder="jane@example.com" required />
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea
              rows={4}
              required
              placeholder="How can we assist you today?"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
            />
          </div>
          <Button type="button" variant="primary" className="w-full">
            Submit Message
          </Button>
        </form>
      </div>
    </div>
  );
}
