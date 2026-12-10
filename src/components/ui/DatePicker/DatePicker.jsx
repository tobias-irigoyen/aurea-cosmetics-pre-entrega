import { useEffect, useId, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { es } from "react-day-picker/locale";
import { format, isValid, parse, startOfDay } from "date-fns";
import { CalendarDays } from "lucide-react";
import "react-day-picker/style.css";
import "./DatePicker.scss";

const DISPLAY_FORMAT = "dd/MM/yyyy";
const STORE_FORMAT = "yyyy-MM-dd";

// "2026-12-24" -> Date (en hora local, sin corrimientos por zona horaria)
const fromStored = (value) => {
  if (!value) return undefined;
  const date = parse(value, STORE_FORMAT, new Date());
  return isValid(date) ? date : undefined;
};

const toDisplay = (value) => {
  const date = fromStored(value);
  return date ? format(date, DISPLAY_FORMAT) : "";
};

// Acepta lo que escribe el usuario: dd/mm/aaaa (también con - o .)
const parseTyped = (text) => {
  const clean = text.trim().replace(/[-.]/g, "/");
  if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(clean)) return null;
  const date = parse(clean, "d/M/yyyy", new Date());
  return isValid(date) ? date : null;
};

/**
 * Selector de fecha en español (dd/mm/aaaa).
 * value / onChange trabajan con texto "aaaa-mm-dd" o "" (vacío).
 * onInvalid se llama con un mensaje si lo escrito no es una fecha válida.
 */
const DatePicker = ({
  id,
  name,
  value,
  onChange,
  onInvalid,
  disablePast = false,
  placeholder = "dd/mm/aaaa",
  invalid = false,
}) => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(() => toDisplay(value));
  const [lastValue, setLastValue] = useState(value);
  const [month, setMonth] = useState(() => fromStored(value) || new Date());
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const popoverId = useId();

  // Si el valor cambia desde afuera (por ejemplo, al limpiar el formulario)
  if (value !== lastValue) {
    setLastValue(value);
    setText(toDisplay(value));
    if (value) setMonth(fromStored(value) || new Date());
  }

  const selected = fromStored(value);
  const today = startOfDay(new Date());

  // Cerrar con clic afuera o Escape
  useEffect(() => {
    if (!open) return undefined;
    const handlePointer = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        inputRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  // Avisa el cambio al formulario. Se registra como "último valor" para que
  // la sincronización de arriba no pise lo que el usuario está escribiendo.
  const emit = (date) => {
    const next = date ? format(date, STORE_FORMAT) : "";
    setLastValue(next);
    onChange(next);
  };

  const handleSelect = (date) => {
    emit(date);
    setText(date ? format(date, DISPLAY_FORMAT) : "");
    if (date) setMonth(date);
    setOpen(false);
    inputRef.current?.focus();
  };

  const handleTextChange = (event) => {
    // Solo números y barras, máximo 10 caracteres (dd/mm/aaaa)
    let next = event.target.value.replace(/[^\d/]/g, "").slice(0, 10);
    // Si se escriben o pegan solo números, agrega las barras: 15012027 -> 15/01/2027
    if (!next.includes("/")) {
      const digits = next.slice(0, 8);
      next = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join("/");
    } else if (/^\d{2}\/\d{3}$/.test(next)) {
      next = `${next.slice(0, 5)}/${next.slice(5)}`;
    }
    setText(next);

    if (next === "") {
      emit(undefined);
      return;
    }
    const date = parseTyped(next);
    if (date) {
      emit(date);
      setMonth(date);
    }
  };

  const handleBlur = () => {
    if (text === "") return;
    const date = parseTyped(text);
    if (date) {
      // Normaliza 1/2/2027 -> 01/02/2027
      setText(format(date, DISPLAY_FORMAT));
    } else {
      // Deja el texto para que se vea qué está mal, pero sin fecha guardada
      emit(undefined);
      onInvalid?.("Ingresá una fecha válida con el formato dd/mm/aaaa.");
    }
  };

  return (
    <div className={`date-picker${invalid ? " date-picker--invalid" : ""}`} ref={wrapperRef}>
      <div className="date-picker__field">
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          value={text}
          onChange={handleTextChange}
          onBlur={handleBlur}
          aria-invalid={invalid}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? popoverId : undefined}
        />
        <button
          type="button"
          className="date-picker__toggle"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Cerrar calendario" : "Abrir calendario"}
        >
          <CalendarDays size={18} />
        </button>
      </div>

      {open && (
        <div className="date-picker__popover" id={popoverId} role="dialog" aria-label="Elegir fecha">
          <DayPicker
            mode="single"
            locale={es}
            weekStartsOn={1}
            selected={selected}
            onSelect={handleSelect}
            month={month}
            onMonthChange={setMonth}
            disabled={disablePast ? { before: today } : undefined}
            startMonth={disablePast ? today : undefined}
            showOutsideDays
            autoFocus
          />
          <div className="date-picker__footer">
            <button
              type="button"
              className="date-picker__link"
              onClick={() => {
                setMonth(today);
                handleSelect(today);
              }}
            >
              Hoy
            </button>
            <button
              type="button"
              className="date-picker__link date-picker__link--muted"
              onClick={() => handleSelect(undefined)}
              disabled={!value}
            >
              Borrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
