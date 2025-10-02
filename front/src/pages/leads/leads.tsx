import { app } from "@/atoms/kuepa";
import { useEffect, useState } from "react";
import Modal from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ProgramService } from "@/services/programService";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { LeadService } from "@/services/leadService";

export interface LeadsProps {}

interface ModalFormProps {
  isOpen: boolean;
  onClose: () => void;
  programs: any[];
  onSubmit: (leadData: any) => void;
}

const ModalForm: React.FC<ModalFormProps> = ({
  isOpen,
  onClose,
  programs,
  onSubmit,
}) => {
  const [message, setMessage] = useState("");

  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProgram) {
      setMessage("Debes seleccionar un programa de interés");
      return;
    }
    const prospect = {
      full_name: `${first_name} ${last_name}`,
      first_name: first_name,
      last_name: last_name,
      email: email,
      phone: phone,
      interestProgram: selectedProgram,
    };
    onSubmit(prospect);
    onClose();
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setSelectedProgram(null);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Consigue tu plan ideal">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Nombres"
          value={first_name}
          onChange={(e) => {
            setFirstName(e.target.value);
          }}
          required
        />
        <Input
          type="text"
          placeholder="Apellidos"
          value={last_name}
          onChange={(e) => {
            setLastName(e.target.value);
          }}
          required
        />
        <Input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          required
        />
        <Input
          type="tel"
          name="phone"
          placeholder="Celular"
          pattern="[0-9]{10}"
          maxLength={10}
          value={phone}
          onChange={(e) => {
            e.target.value = e.target.value.replace(/\D/g, "");
            setPhone(e.target.value);
          }}
          required
        />
        <Label className="text-sm font-medium text-gray-600 mb-1">
          Programa de interés:
        </Label>
        {programs ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="rounded-md border border-gray-300 bg-white px-3 py-2 ml-[10px] text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
              {programs.find((p: any) => p._id === selectedProgram)?.name ||
                "Selecciona una opción"}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuRadioGroup
                value={selectedProgram}
                onValueChange={setSelectedProgram}
              >
                {programs.map((program: any) => (
                  <DropdownMenuRadioItem key={program._id} value={program._id}>
                    {program.name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Label className="flex items-center space-x-2">
            Cuidado! Falta cargar los programas
          </Label>
        )}
        <br />
        <Label className="flex items-center space-x-2">{message}</Label>
        <Button
          type="submit"
          variant="outline"
          tone="purple"
          activeAccent="purple"
        >
          Enviar
        </Button>
      </form>
    </Modal>
  );
};

export default function Leads(props?: LeadsProps) {
  const [open, setOpen] = useState(false);
  const [programs, setPrograms] = useState<any[]>(
    JSON.parse(localStorage.getItem("programsList")) || null
  );
  const programService = new ProgramService("/program");
  const leadService = new LeadService("/lead");

  const handleLeadSubmit = async (leadData: any) => {
    try {
      const response = await leadService.save({leadData});
      console.log("🚀 ~ handleLeadSubmit ~ response:", response)
      if (response.code === 200) {
        alert("¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.");
      } else {
      }
      console.log("Lead guardado:", response);
    } catch (error) {
      console.error("Error al guardar el lead:", error);
    }
  };

  useEffect(() => {
    app.set({
      ...(app.get() || {}),
      app: "kuepa",
      module: "leads",
      window: "crm",
      back: null,
      accent: "purple",
      breadcrumb: [
        {
          title: "Leads",
          url: "/leads",
        },
      ],
    });
    const fetchData = async () => {
      const response = await programService.getAll();
      localStorage.setItem("programsList", JSON.stringify(response.programs));
      setPrograms(response.programs);
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="relative w-full h-96">
        <img
          src="/images/bannerEstudio.jpg"
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-purple-700/60"></div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center flex-col p-4 text-center">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">
            Bienvenido a nuestro programa
          </h1>
          <br />
          <p className="mt-2 text-lg text-white drop-shadow-lg">
            Explora nuestras opciones y encuentra la mejor para ti.
          </p>
          <br />
          <Button
            tone="purple"
            activeAccent="purple"
            onClick={() => setOpen(true)}
          >
            Contáctanos
          </Button>
        </div>
        <ModalForm
          isOpen={open}
          onClose={() => setOpen(false)}
          programs={programs}
          onSubmit={handleLeadSubmit}
        />
      </div>
    </>
  );
}
