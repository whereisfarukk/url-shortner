"use client";
import React, { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const ShortenForm = () => {
  const [url, setUrl] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(url);
  };
  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="space-y-4">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="h-12"
          type="url"
          placeholder="Enter URL to Shorten"
          required
        />
        <Button className="w-full p-2" type="submit">
          Click me
        </Button>
      </div>
    </form>
  );
};

export default ShortenForm;
