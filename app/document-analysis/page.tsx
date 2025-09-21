"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import { FileText, Upload, Loader2, CheckCircle, AlertCircle, Download } from "lucide-react"
import { useDropzone } from "react-dropzone"

interface AnalysisResult {
  orderTypes: string[]
  patientName: {
    firstName: string
    lastName: string
  }
  practice?: string
  referringProvider?: string
  bodyParts: string[]
  phoneNumber?: string
  dateOfBirth?: string
  dateOfInjury?: string
}

export default function DocumentAnalysisPage() {
  const [file, setFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string>("")

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0]
    if (selectedFile) {
      setFile(selectedFile)
      setResult(null)
      setError("")
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
      "text/plain": [".txt"],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const analyzeDocument = async () => {
    if (!file) return

    setIsAnalyzing(true)
    setError("")

    try {
      // Convert file to base64
      const fileData = await new Promise<string>((resolve) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.readAsDataURL(file)
      })

      const response = await fetch("/api/structured", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          file: {
            data: fileData,
            mediaType: file.type,
            filename: file.name,
          },
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze document")
      }

      const data = await response.json()
      setResult(data.extractedData)
    } catch (err) {
      console.error("Error analyzing document:", err)
      setError("Failed to analyze document. Please try again or ensure the document contains medical information.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetAnalysis = () => {
    setFile(null)
    setResult(null)
    setError("")
  }

  const exportResults = () => {
    if (!result) return

    const dataStr = JSON.stringify(result, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `medical-analysis-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <FileText className="h-10 w-10 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Medical Document Analysis</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload medical documents, lab reports, or prescriptions to extract and organize key information using AI.
            </p>
          </div>

          {!result ? (
            <div className="space-y-6">
              {/* Upload Area */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5 text-primary" />
                    Upload Medical Document
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                      isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center gap-4">
                      <Upload className="h-12 w-12 text-muted-foreground" />
                      {isDragActive ? (
                        <p className="text-lg text-primary">Drop the file here...</p>
                      ) : (
                        <div>
                          <p className="text-lg text-foreground mb-2">
                            Drag & drop a medical document here, or click to select
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Supports PDF, images (PNG, JPG), and text files up to 10MB
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {file && (
                    <div className="mt-4 p-4 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium text-foreground">{file.name}</p>
                            <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <Button onClick={analyzeDocument} disabled={isAnalyzing} className="ml-4">
                          {isAnalyzing ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <FileText className="mr-2 h-4 w-4" />
                              Analyze Document
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                        <div>
                          <h4 className="font-medium text-destructive">Analysis Failed</h4>
                          <p className="text-sm text-destructive/80 mt-1">{error}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Supported Document Types */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Supported Document Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Medical Records</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Lab reports and test results</li>
                        <li>• Prescription documents</li>
                        <li>• Medical referrals</li>
                        <li>• Discharge summaries</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">File Formats</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• PDF documents (.pdf)</li>
                        <li>• Images (.png, .jpg, .jpeg)</li>
                        <li>• Text files (.txt)</li>
                        <li>• Maximum size: 10MB</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Success Banner */}
              <Card className="border-primary bg-primary/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-primary mb-1">Analysis Complete</h3>
                      <p className="text-sm text-muted-foreground">
                        Successfully extracted information from your medical document.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Extracted Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Extracted Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Patient Information */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Patient Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Patient Name</Label>
                        <p className="text-foreground">
                          {result.patientName.firstName} {result.patientName.lastName}
                        </p>
                      </div>
                      {result.dateOfBirth && (
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                          <p className="text-foreground">{result.dateOfBirth}</p>
                        </div>
                      )}
                      {result.phoneNumber && (
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Phone Number</Label>
                          <p className="text-foreground">{result.phoneNumber}</p>
                        </div>
                      )}
                      {result.dateOfInjury && (
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Date of Injury</Label>
                          <p className="text-foreground">{result.dateOfInjury}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Medical Details */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Medical Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Order Types</Label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {result.orderTypes.map((type, index) => (
                            <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Affected Body Parts</Label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {result.bodyParts.map((part, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-secondary/10 text-secondary-foreground text-sm rounded-md"
                            >
                              {part}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Provider Information */}
                  {(result.practice || result.referringProvider) && (
                    <div>
                      <h3 className="font-semibold text-foreground mb-3">Provider Information</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {result.practice && (
                          <div>
                            <Label className="text-sm font-medium text-muted-foreground">Practice</Label>
                            <p className="text-foreground">{result.practice}</p>
                          </div>
                        )}
                        {result.referringProvider && (
                          <div>
                            <Label className="text-sm font-medium text-muted-foreground">Referring Provider</Label>
                            <p className="text-foreground">{result.referringProvider}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    <Button onClick={exportResults} variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Export Results
                    </Button>
                    <Button onClick={resetAnalysis} variant="outline">
                      Analyze New Document
                    </Button>
                    <Button asChild>
                      <a href="/records/new">Add to Health Records</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
