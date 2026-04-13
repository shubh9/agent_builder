import type { Document } from "@/types";

export const collections = [
  { id: "col-1", name: "Product Docs", documentCount: 84, size: "12.4 MB", lastUpdated: "2026-04-10" },
  { id: "col-2", name: "Support FAQs", documentCount: 156, size: "8.1 MB", lastUpdated: "2026-04-09" },
  { id: "col-3", name: "Sales Playbook", documentCount: 32, size: "5.7 MB", lastUpdated: "2026-04-07" },
  { id: "col-4", name: "Onboarding Materials", documentCount: 48, size: "22.3 MB", lastUpdated: "2026-04-11" },
];

export const documents: Document[] = [
  {
    id: "doc-1",
    name: "Getting Started Guide.pdf",
    type: "PDF",
    size: "2.4 MB",
    collection: "Onboarding Materials",
    status: "indexed",
    uploadedAt: "2026-04-11T09:00:00Z",
  },
  {
    id: "doc-2",
    name: "API Reference v3.md",
    type: "Markdown",
    size: "512 KB",
    collection: "Product Docs",
    status: "indexed",
    uploadedAt: "2026-04-10T14:00:00Z",
  },
  {
    id: "doc-3",
    name: "Pricing FAQ.docx",
    type: "DOCX",
    size: "128 KB",
    collection: "Support FAQs",
    status: "indexed",
    uploadedAt: "2026-04-09T11:30:00Z",
  },
  {
    id: "doc-4",
    name: "Sales Objection Handling.pdf",
    type: "PDF",
    size: "1.1 MB",
    collection: "Sales Playbook",
    status: "indexed",
    uploadedAt: "2026-04-07T16:00:00Z",
  },
  {
    id: "doc-5",
    name: "Product Changelog Q1 2026.md",
    type: "Markdown",
    size: "88 KB",
    collection: "Product Docs",
    status: "processing",
    uploadedAt: "2026-04-12T08:00:00Z",
  },
  {
    id: "doc-6",
    name: "Enterprise Setup Guide.pdf",
    type: "PDF",
    size: "4.2 MB",
    collection: "Onboarding Materials",
    status: "failed",
    uploadedAt: "2026-04-12T09:00:00Z",
  },
  {
    id: "doc-7",
    name: "Troubleshooting Handbook.pdf",
    type: "PDF",
    size: "3.3 MB",
    collection: "Support FAQs",
    status: "indexed",
    uploadedAt: "2026-04-06T10:00:00Z",
  },
];
