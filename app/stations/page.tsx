"use client";

import { redirect } from 'next/navigation';

export default function StationPage() {
    redirect(`/?error=Please choose a route`);
    return null;
}