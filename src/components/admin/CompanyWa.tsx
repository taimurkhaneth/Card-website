"use client";
import { WaConnect } from "@/components/wa/WaConnect";
import { companyConnect, companyDisconnect, companyStatus } from "@/app/actions/wa";
export function CompanyWa() { return <WaConnect status={companyStatus} connect={companyConnect} disconnect={companyDisconnect} label="the business WhatsApp" />; }
