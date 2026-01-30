/**
 * Patent Domain
 * Example collection with custom patent-specific fields
 */

import type { CollectionConfig, AttributeConfig } from "@/lib/collection-types";

export interface Patent {
  id: string;
  title: string;
  abstract: string;
  inventor: string;
  filingDate: string;
  grantDate: string | null;
  patentNumber: string;
  field: string;
  status: "granted" | "pending" | "expired";
  citationCount: number;
}

export const PATENT_FIELDS = [
  { value: "ai", label: "Artificial Intelligence" },
  { value: "biotech", label: "Biotechnology" },
  { value: "mechanical", label: "Mechanical" },
  { value: "software", label: "Software" },
  { value: "materials", label: "Materials Science" },
];

export const PATENT_STATUSES = [
  { value: "granted", label: "Granted" },
  { value: "pending", label: "Pending" },
  { value: "expired", label: "Expired" },
];

export const patentAttributes: AttributeConfig<Patent>[] = [
  {
    id: "title",
    label: "Patent Title",
    accessorKey: "title",
    enableGlobalSearch: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
  },
  {
    id: "patentNumber",
    label: "Patent Number",
    accessorKey: "patentNumber",
    enableGlobalSearch: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
  },
  {
    id: "abstract",
    label: "Abstract",
    accessorKey: "abstract",
    enableGlobalSearch: true,
    enableSorting: false,
  },
  {
    id: "inventor",
    label: "Inventor",
    accessorKey: "inventor",
    enableGlobalSearch: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
  },
  {
    id: "field",
    label: "Field",
    accessorKey: "field",
    enableColumnFilter: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
    filterType: "select",
    filterOptions: PATENT_FIELDS,
  },
  {
    id: "status",
    label: "Status",
    accessorKey: "status",
    enableColumnFilter: true,
    enableSorting: true,
    sortingFn: "alphanumeric",
    filterType: "select",
    filterOptions: PATENT_STATUSES,
  },
  {
    id: "filingDate",
    label: "Filing Date",
    accessorKey: "filingDate",
    enableSorting: true,
    sortingFn: "datetime",
  },
  {
    id: "grantDate",
    label: "Grant Date",
    accessorKey: "grantDate",
    enableSorting: true,
    sortingFn: "datetime",
  },
  {
    id: "citationCount",
    label: "Citations",
    accessorKey: "citationCount",
    enableColumnFilter: true,
    enableSorting: true,
    sortingFn: "basic",
  },
];

export const patentConfig: CollectionConfig<Patent> = {
  attributes: patentAttributes,
  searchPlaceholder: "Search patents by title, number, or inventor...",
  pageSize: 10,
};

// Mock data
export const mockPatents: Patent[] = [
  {
    id: "1",
    title: "Method for Distributed Neural Networks",
    abstract: "A system and method for training neural networks across distributed computing resources",
    inventor: "Dr. Jane Smith",
    filingDate: "2019-03-15",
    grantDate: "2021-06-22",
    patentNumber: "US10,987,654",
    field: "ai",
    status: "granted",
    citationCount: 127,
  },
  {
    id: "2",
    title: "Genetic Algorithm for Protein Folding",
    abstract: "An optimization algorithm for predicting protein three-dimensional structures",
    inventor: "Prof. John Chen",
    filingDate: "2020-01-10",
    grantDate: "2022-11-18",
    patentNumber: "US11,234,567",
    field: "biotech",
    status: "granted",
    citationCount: 89,
  },
  {
    id: "3",
    title: "Quantum Error Correction Techniques",
    abstract: "Novel methods for error correction in quantum computing systems",
    inventor: "Dr. Alice Johnson",
    filingDate: "2021-05-20",
    grantDate: null,
    patentNumber: "US20210234567",
    field: "ai",
    status: "pending",
    citationCount: 12,
  },
  {
    id: "4",
    title: "Lightweight Composite Materials",
    abstract: "A new class of carbon-fiber composites for aerospace applications",
    inventor: "Dr. Robert Martinez",
    filingDate: "2018-08-12",
    grantDate: "2020-12-08",
    patentNumber: "US10,543,210",
    field: "materials",
    status: "granted",
    citationCount: 156,
  },
  {
    id: "5",
    title: "Software Optimization Framework",
    abstract: "A framework for automated software optimization across multiple platforms",
    inventor: "Dr. Sarah Williams",
    filingDate: "2019-11-05",
    grantDate: "2021-03-16",
    patentNumber: "US10,765,432",
    field: "software",
    status: "granted",
    citationCount: 64,
  },
  {
    id: "6",
    title: "Biomimetic Robotic Actuators",
    abstract: "Actuators designed using principles from biological systems",
    inventor: "Dr. Michael Brown",
    filingDate: "2020-06-30",
    grantDate: "2022-09-14",
    patentNumber: "US11,123,456",
    field: "mechanical",
    status: "granted",
    citationCount: 41,
  },
  {
    id: "7",
    title: "Scalable Blockchain Architecture",
    abstract: "A blockchain design enabling high-throughput transactions",
    inventor: "Dr. Emily Davis",
    filingDate: "2021-02-14",
    grantDate: null,
    patentNumber: "US20210456789",
    field: "software",
    status: "pending",
    citationCount: 8,
  },
  {
    id: "8",
    title: "Gene Editing Delivery System",
    abstract: "Method for efficient delivery of CRISPR components to target cells",
    inventor: "Dr. Thomas Anderson",
    filingDate: "2017-09-22",
    grantDate: "2019-05-21",
    patentNumber: "US10,234,567",
    field: "biotech",
    status: "expired",
    citationCount: 203,
  },
  {
    id: "9",
    title: "Advanced Water Purification",
    abstract: "Novel filtration membrane for removing micro-pollutants",
    inventor: "Dr. Lisa Taylor",
    filingDate: "2019-07-11",
    grantDate: "2021-10-12",
    patentNumber: "US10,987,432",
    field: "materials",
    status: "granted",
    citationCount: 78,
  },
  {
    id: "10",
    title: "Real-time Machine Learning Inference",
    abstract: "System for running ML models efficiently on edge devices",
    inventor: "Dr. David Lee",
    filingDate: "2020-09-03",
    grantDate: null,
    patentNumber: "US20200789456",
    field: "ai",
    status: "pending",
    citationCount: 15,
  },
];
