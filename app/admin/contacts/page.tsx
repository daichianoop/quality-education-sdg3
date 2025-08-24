"use client"

import { useState, useEffect } from "react"
import { AdminGuard } from "@/components/admin-guard"
import { AdminHeader } from "@/components/admin-header"
import { createClient } from "@/lib/supabase/client"
import { Mail, Calendar, Trash2 } from "lucide-react"

interface ContactSubmission {
  id: string
  name: string
  email: string
  subject: string
  message: string
  created_at: string
}

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<ContactSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null)
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null)

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("contact_submissions")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      setContacts(data || [])
    } catch (error) {
      console.error("Error fetching contacts:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (contactId: string) => {
    if (!confirm("Are you sure you want to delete this contact submission?")) {
      return
    }

    setDeleteLoading(contactId)
    try {
      const supabase = createClient()
      const { error } = await supabase.from("contact_submissions").delete().eq("id", contactId)

      if (error) throw error

      setContacts(contacts.filter((contact) => contact.id !== contactId))
      if (selectedContact?.id === contactId) {
        setSelectedContact(null)
      }
    } catch (error) {
      console.error("Error deleting contact:", error)
      alert("Failed to delete contact submission. Please try again.")
    } finally {
      setDeleteLoading(null)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <AdminGuard>
        <div className="min-h-screen bg-background">
          <AdminHeader />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading contact submissions...</p>
            </div>
          </div>
        </div>
      </AdminGuard>
    )
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-serif font-bold text-3xl text-foreground mb-2">Contact Submissions</h1>
            <p className="text-muted-foreground">Manage and respond to user inquiries</p>
          </div>

          {contacts.length === 0 ? (
            <div className="text-center py-12">
              <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No contact submissions yet.</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact List */}
              <div className="space-y-4">
                <h2 className="font-medium text-foreground mb-4">All Messages ({contacts.length})</h2>
                <div className="space-y-3">
                  {contacts.map((contact) => (
                    <div
                      key={contact.id}
                      className={`bg-card border rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedContact?.id === contact.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted/50"
                      }`}
                      onClick={() => setSelectedContact(contact)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-foreground truncate">{contact.subject}</h3>
                          <p className="text-sm text-muted-foreground">From: {contact.name}</p>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDelete(contact.id)
                            }}
                            disabled={deleteLoading === contact.id}
                            className="text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(contact.created_at)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Details */}
              <div className="lg:sticky lg:top-8">
                {selectedContact ? (
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h2 className="font-serif font-bold text-xl text-foreground mb-2">{selectedContact.subject}</h2>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>
                            <strong>From:</strong> {selectedContact.name}
                          </p>
                          <p>
                            <strong>Email:</strong>{" "}
                            <a href={`mailto:${selectedContact.email}`} className="text-primary hover:underline">
                              {selectedContact.email}
                            </a>
                          </p>
                          <p>
                            <strong>Date:</strong> {formatDate(selectedContact.created_at)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="font-medium text-foreground mb-3">Message</h3>
                      <div className="bg-muted p-4 rounded-md">
                        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                          {selectedContact.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        Reply via Email
                      </a>
                      <button
                        onClick={() => handleDelete(selectedContact.id)}
                        disabled={deleteLoading === selectedContact.id}
                        className="border border-destructive text-destructive px-4 py-2 rounded-md hover:bg-destructive/10 transition-colors disabled:opacity-50 inline-flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-card border border-border rounded-lg p-12 text-center">
                    <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-medium text-foreground mb-2">Select a Message</h3>
                    <p className="text-muted-foreground">Choose a contact submission from the list to view details</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminGuard>
  )
}
