"use client"
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import {
    ListView
} from "@/components/refine-ui/views/list-view";
import { DEPARTMENT_OPTIONS } from "@app/constants";
import { Subject } from "@app/types";
import { CreateButton } from "@components/refine-ui/buttons/create";
import { Breadcrumb } from "@components/refine-ui/layout/breadcrumb";
import { Badge } from "@components/ui/badge";
import { Input } from "@components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select';
import { useTable } from "@refinedev/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";



export default function PostList() {

     const [searchQuery, setSearchQuery] = useState("");
        const [selectedDepartment, setSelectedDepartment] = useState("all");

        const departmentFilters = selectedDepartment === 'all' ? [] : [
            {field: 'department', operator: 'eq' as const, value: selectedDepartment} ]

 const searchFilters = searchQuery ? [{field: 'name', operator: 'contains' as const, value: searchQuery}] : [];
       
  const columns = useMemo<ColumnDef<Subject>[]>(
    () => [
      {
                id: 'code',
                accessorKey: 'code',
                size: 100,
                header: ()=> <p>Code</p>,
                cell:({getValue}) => <Badge>{getValue<string>()}</Badge>
            },
            {
                id: 'name',
                accessorKey: 'name',
                size: 200,
                header: ()=> <p>Name</p>,
                cell:({getValue}) => <span className="text-foreground">{getValue<string>()}</span>,
                filterFn: 'includesString'
            },
         {
                id: 'department',
                accessorKey: 'department',
                size: 150,
                header: ()=> <p>department</p>,
                cell:({getValue}) => <Badge variant="secondary">{getValue<string>()}</Badge>,
              },
              {
                id: 'description',
                accessorKey: 'description',
                size: 150,
                header: ()=> <p>description</p>,
                cell:({getValue}) => <span className="truncate line-clamp-2" >{getValue<string>()}</span>,
              }
  
  
    ],
    [],
  );

  const subjectTable = useTable<Subject>({
    columns,
      refineCoreProps: {
            resource: 'subjects',
            pagination: {
                pageSize:10, mode: 'server'
            },
            filters:{
                permanent:[...departmentFilters, ...searchFilters]
            },
            sorters: {
                initial: [
                    {field: 'id', order : 'desc'}
                ]
            }
        }
  });

 return (
    <ListView>
      <Breadcrumb />

      <h1 className="page-title">Subjects</h1>

      <p className="intro-row">
        Quick access to all available subjects
      </p>

     <div className= "action-row">
         <div className="search-field">
            <Search className ="search-icon"/>
            <Input type="text"
             placeholder="Search subjects..." className="pl-10 w-full"
             value={searchQuery}
             onChange= {(e)=>setSearchQuery(e.target.value)}/>
         </div>
    
    <div className="flex gap-2 w-full sm:w-auto">
        {/* Subject list would be rendered here */}
        <Select value={selectedDepartment}
         onValueChange={ setSelectedDepartment}>
         <SelectTrigger>
             <SelectValue placeholder="Select a department"/>
        </SelectTrigger> 
        <SelectContent>
            <SelectItem value="all">
                All Departments
          </SelectItem>
           {DEPARTMENT_OPTIONS.map((department) => (
                                <SelectItem 
                                    key={department.value} 
                                    value={department.value}
                                >
                                    {department.label}
                                </SelectItem>
                            ))}
         </SelectContent>   
        </Select>
        <CreateButton/>
    </div>
    </div>
    <DataTable table ={subjectTable}/>
    </ListView>
  );
}