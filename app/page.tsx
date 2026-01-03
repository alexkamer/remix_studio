"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Download, Share2, Copy, Image as ImageIcon, Type } from "lucide-react";

export default function RemixEngine() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<{
    tweets: string[];
    slides: { title: string; content: string }[];
  } | null>(null);

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (output?.slides && currentSlide < output.slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const handleRemix = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    setOutput(null);

    try {
      const response = await fetch("/api/remix", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: input }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate");
      }

      const data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error("Remix error:", error);
      alert("Failed to remix content. Make sure your local AI (Ollama) is running!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", paddingBottom: "4rem" }}>

      {/* Hero Section */}
      <div style={{ marginBottom: "3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem", background: "var(--accent-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Remix Your Content
        </h2>
        <p style={{ color: "var(--text-muted)" }}>Paste your text or URL below to generate multi-channel assets instantly.</p>
      </div>

      {/* Input Section */}
      <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your blog post, video transcript, or thoughts here..."
          style={{
            width: "100%",
            minHeight: "120px",
            backgroundColor: "rgba(0,0,0,0.2)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "1rem",
            color: "var(--text-main)",
            fontSize: "1rem",
            marginBottom: "1rem",
            resize: "vertical",
            outline: "none",
          }}
        />
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            className="btn btn-primary"
            onClick={handleRemix}
            disabled={isLoading || !input}
            style={{ opacity: isLoading || !input ? 0.7 : 1 }}
          >
            {isLoading ? (
              <>
                <Sparkles size={18} className="spin" />
                Remixing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate Assets
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results Section */}
      {output && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", animation: "fadeIn 0.5s ease" }}>

          {/* Text Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <Type size={18} color="var(--primary)" />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>Twitter Thread</h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {(output.tweets || []).map((tweet, i) => (
                <div key={i} className="glass-panel" style={{ padding: "1rem", position: "relative" }}>
                  <div style={{ position: "absolute", left: "-10px", top: "50%", transform: "translateY(-50%)", width: "2px", height: "70%", background: "var(--border)" }}></div>
                  <p style={{ fontSize: "0.95rem", lineHeight: "1.5", marginBottom: "0.75rem" }}>{tweet}</p>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button className="btn-ghost" style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}><Copy size={14} /> Copy</button>
                  </div>
                </div>
              ))}
              {(!output.tweets || output.tweets.length === 0) && (
                <div style={{ padding: "1rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                  No tweets generated. Try again or check logs.
                </div>
              )}
            </div>
          </div>

          {/* Visual Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <ImageIcon size={18} color="#ec4899" />
                <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>Visual Carousel</h3>
              </div>
              <button className="btn btn-ghost" style={{ fontSize: "0.8rem" }}>
                <Download size={14} /> Export PDF
              </button>
            </div>

            <div
              style={{
                aspectRatio: "4/5",
                backgroundColor: "var(--surface)",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
                overflow: "hidden",
                position: "relative"
              }}
            >
              {/* Mock Carousel Content (Just showing first slide for now or a list) */}
              <div style={{ height: "100%", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "center", background: "linear-gradient(135deg, #1e1e24 0%, #131316 100%)" }}>
                <span style={{
                  display: "inline-block",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.1)",
                  fontSize: "0.7rem",
                  alignSelf: "flex-start",
                  marginBottom: "1.5rem"
                }}>
                  Slide {currentSlide + 1} of {output.slides?.length || 4}
                </span>
                <h2 style={{ fontSize: "1.8rem", fontWeight: 800, lineHeight: "1.2", marginBottom: "1rem", background: "linear-gradient(to right, #fff, #a1a1aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {output.slides?.[currentSlide]?.title || "Generating..."}
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>
                  {output.slides?.[currentSlide]?.content || "No visual content generated."}
                </p>

                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ width: "24px", height: "24px", background: "var(--primary)", borderRadius: "50%" }}></div>
                  <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>@AlexKamer</span>
                </div>
              </div>

              {/* Carousel Controls Mock */}
              <div style={{ position: "absolute", bottom: "1rem", right: "1rem", display: "flex", gap: "0.5rem" }}>
                <button style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(0,0,0,0.5)", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem", marginTop: "1rem" }}>
              {(output.slides || [1, 2, 3]).map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  style={{
                    aspectRatio: "4/5",
                    background: idx === currentSlide ? "var(--primary)" : "var(--surface-hover)",
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    cursor: "pointer",
                    opacity: idx === currentSlide ? 1 : 0.6
                  }}></div>
              ))}
            </div>
          </div>

        </div>
      )}

      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
