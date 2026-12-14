import React from "react";
import { useState } from 'react';
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { ListView } from "@/components/refine-ui/views/list-view";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { CreateButton } from "@/components/refine-ui/buttons/create";
import { Subject } from '@/types'
import { ColumnDef } from  "@tanstack/react-table";
import { useTable } from "@refinedev/react-table";
import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/refine-ui/data-table/data-table";

const SubjectsList = () => {

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const searchFilters = searchQuery ? [
    { field: "name", operator: "contains" as const, value: searchQuery },
  ] : [];

  const departmentFilters = selectedDepartment === "all" ? [] :[
    { field: "department", operator: "eq" as const, value: selectedDepartment },
  ];
  const subjectTable = useTable<Subject>({
  columns: useMemo<ColumnDef<Subject>[]>(
    () => [
      {
        id: "code",
        accessorKey: "code",
        size: 100,
        header: () => <p className="column-title ml-2">Code</p>,
        cell: ({ getValue }) => <Badge>{getValue<string>()}</Badge>,
      },
      {
        id: "name",
        accessorKey: "name",
        size: 200,
        header: () => <p className="column-title ml-2">Name</p>,
        cell: ({ getValue }) => 
          <span className="text-foreground">{getValue<string>()}</span>,
        filterFn: "includesString",
      },
      {
        id: "department",
        accessorKey: "department",
        size: 150,
        header: () => <p className="column-title ml-2">Department</p>,
        cell: ({ getValue }) => 
          <Badge variant="secondary">{getValue<string>()}</Badge> ,
        filterFn: "includesString",
      },
      {
        id: "description",
        accessorKey: "description",
        size: 200,
        header: () => <p className="column-title ml-2">Description</p>,
        cell: ({ getValue }) => 
          <span className="truncate  line-clamp-2">{getValue<string>()}</span>,
        filterFn: "includesString",
      }
    ],
    []
  ),
  refineCoreProps: {
    resource: "subjects",
    pagination: {
      pageSize: 10,
      mode: "server",
    },
    filters: {
      permanent:[...departmentFilters,...searchFilters]
     },
    sorters: {
      initial: [
        {
          field: "name",
          order: "desc",
        },
      ]
    },
  },
});

  return (
    <ListView>
      <Breadcrumb />
      <h1 className="page-title">Subjects</h1>
      <div className="intro-row">
        <p>Quick access...</p>
        <div className="actions-row">
          <div className="search-field">
            <Search className="search-icon" />
            <Input
              type="text"
              placeholder="Search by name"
              className="pl-10 w-full"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Select value="all" onValueChange={() => {}}>
              <SelectTrigger>
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
              </SelectContent>
            </Select>
            <CreateButton />
          </div>
        </div>
      </div>

       <DataTable table={subjectTable} />
    </ListView>

    
  );
};

export default SubjectsList;
