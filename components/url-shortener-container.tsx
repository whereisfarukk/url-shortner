"use client";
import React, { useState } from "react";
import ShortenForm from "./shorten-form";
import UrlList from "./url-list";

const UrlShortenerContainer = () => {
  const [refreshKey, setRefreshkey] = useState(0);
  const handleUrlShortener = () => {
    setRefreshkey((prev) => prev + 1);
  };
  return (
    <div>
      <ShortenForm handleUrlShortener={handleUrlShortener} />
      <UrlList key={refreshKey} />
    </div>
  );
};

export default UrlShortenerContainer;
