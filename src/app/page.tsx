"use client";

import { useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Editor } from '../components/Editor';
import { Header } from '../components/Header';
import { useMemoStore } from '../store/useMemoStore';

export default function Home() {
  const { fetchMemos } = useMemoStore();

  useEffect(() => {
    fetchMemos();
  }, [fetchMemos]);

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <Editor />
      </div>
    </div>
  );
}
