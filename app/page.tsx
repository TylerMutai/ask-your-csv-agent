"use client";

import {useCallback, useEffect, useState} from "react";
import Navbar from "@/components/navbar";
import UploadSection from "@/components/upload-section";
import ChatInterface from "@/components/chat-interface";

const key = "CSV_DATA";

interface CSVData {
  fileName: string;
  records: string;
}

export default function Home() {

  const [loading, setLoading] = useState(true);
  const [csvData, setCsvData] = useState<string>();
  const [fileName, setFileName] = useState<string>();

  const handleSettingCsvData = useCallback((fileName: string, data: string) => {
    localStorage.setItem(key, JSON.stringify({fileName, records: data}));
    setFileName(fileName);
    setCsvData(data);
  }, []);

  useEffect(() => {
    const data = localStorage.getItem(key);
    const parsedData: CSVData | null = data ? JSON.parse(data) : null;
    if (parsedData?.records && parsedData?.fileName) {
      handleSettingCsvData(parsedData.fileName, parsedData.records);
    }
    setLoading(false);
  }, [handleSettingCsvData]);


  const handleReset = () => {
    localStorage.clear();
    setFileName("");
    setCsvData("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col">
      <Navbar/>
      <main className="flex-1 flex flex-col">
        {loading ? <>Loading....</> : !csvData || !fileName ? (
          <UploadSection onUpload={handleSettingCsvData}/>
        ) : (
          <ChatInterface csvData={csvData} fileName={fileName} onReset={handleReset}/>
        )}
      </main>
    </div>
  );
}
