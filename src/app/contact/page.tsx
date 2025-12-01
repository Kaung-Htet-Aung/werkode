"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Input, TextArea, Button, Text, Card } from "@/components";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
              About
            </Link>
            <Link href="/contact" className="text-blue-600 hover:text-blue-700 font-medium">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Get in Touch</h1>
        <p className="text-lg text-gray-600 mb-12">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>

        {submitted && (
          <Card className="mb-8 bg-green-50 border-l-4 border-green-500 shadow-sm">
            <Text color="success" className="text-green-800 font-medium">
              ✓ Thank you for your message! We'll get back to you soon.
            </Text>
          </Card>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 mb-16">
          <Input
            type="text"
            id="name"
            name="name"
            label="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
          />

          <Input
            type="email"
            id="email"
            name="email"
            label="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
          />

          <TextArea
            id="message"
            name="message"
            label="Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Tell us what's on your mind..."
          />

          <Button type="submit" variant="primary" size="md" className="w-full py-3">
            Send Message
          </Button>
        </form>

        <div className="pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Other Ways to Connect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-600 mb-2">Email</h3>
              <Text color="secondary">contact@werkode.com</Text>
            </div>
            <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-600 mb-2">Phone</h3>
              <Text color="secondary">+1 (555) 123-4567</Text>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
