import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function PersonalCRM() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    relationship: "",
    hobbies: "",
    family: "",
    challenges: "",
    lastContact: "",
    notes: "",
  });

  const addContact = () => {
    if (!form.name) return;
    setContacts([...contacts, { ...form, id: Date.now() }]);
    setForm({ name: "", relationship: "", hobbies: "", family: "", challenges: "", lastContact: "", notes: "" });
  };

  return (
    <div className="p-6 grid gap-6 max-w-5xl mx-auto">
      <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold">
        CRM Personal – Digitalización de la Empatía
      </motion.h1>

      <Card className="rounded-2xl shadow-sm">
        <CardContent className="grid gap-3 p-4">
          <Input placeholder="Nombre del contacto" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Tipo de relación (cliente, aliado, amigo…)" value={form.relationship} onChange={(e) => setForm({ ...form, relationship: e.target.value })} />
          <Input placeholder="Hobbies / intereses" value={form.hobbies} onChange={(e) => setForm({ ...form, hobbies: e.target.value })} />
          <Input placeholder="Familia (hijos, pareja, datos importantes)" value={form.family} onChange={(e) => setForm({ ...form, family: e.target.value })} />
          <Input placeholder="Retos actuales / objetivos" value={form.challenges} onChange={(e) => setForm({ ...form, challenges: e.target.value })} />
          <Input placeholder="Último contacto" value={form.lastContact} onChange={(e) => setForm({ ...form, lastContact: e.target.value })} />
          <Textarea placeholder="Notas personales" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button onClick={addContact} className="rounded-2xl">Guardar contacto</Button>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {contacts.map((c) => (
          <Card key={c.id} className="rounded-2xl shadow-sm">
            <CardContent className="p-4 grid gap-1 text-sm">
              <strong className="text-lg">{c.name}</strong>
              <span><b>Relación:</b> {c.relationship}</span>
              <span><b>Hobbies:</b> {c.hobbies}</span>
              <span><b>Familia:</b> {c.family}</span>
              <span><b>Retos:</b> {c.challenges}</span>
              <span><b>Último contacto:</b> {c.lastContact}</span>
              <p className="italic">{c.notes}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
