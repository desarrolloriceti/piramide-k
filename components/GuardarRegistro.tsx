'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

interface ResultadoIMC {
  imc: number;
  categoria: 'Bajo peso' | 'Normal' | 'Sobrepeso' | 'Obeso';
  calorias: number;
  macros: {
    proteinas: number;
    carbohidratos: number;
    grasas: number;
  };
}

interface DatosUsuario {
  peso: number;
  altura: number;
  sexo: 'hombre' | 'mujer';
  edad: number;
  actividad: string;
}

interface Props {
  resultado: ResultadoIMC;
  datosUsuario: DatosUsuario;
  plan: string;
  onGuardar?: () => void;
}

export default function GuardarRegistro({
  resultado,
  datosUsuario,
  plan,
  onGuardar,
}: Props) {
  const [email, setEmail] = useState('');
  const [nombre, setNombre] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const validar = (): boolean => {
    if (!email.trim()) {
      setMensaje({ tipo: 'error', texto: 'Ingresa tu email' });
      return false;
    }

    if (!nombre.trim()) {
      setMensaje({ tipo: 'error', texto: 'Ingresa tu nombre' });
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMensaje({ tipo: 'error', texto: 'Email inválido' });
      return false;
    }

    return true;
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validar()) {
      return;
    }

    try {
      setCargando(true);
      setMensaje(null);

      // 1. Crear o actualizar usuario
      let usuarioId: string;

      const { data: usuarioExistente, error: lookupError } = await supabase
        .from('usuarios')
        .select('id')
        .eq('email', email)
        .maybeSingle();

      if (lookupError) throw lookupError;

      if (usuarioExistente) {
        // Actualizar usuario existente
        usuarioId = usuarioExistente.id;

        const { error: updateError } = await supabase
          .from('usuarios')
          .update({
            nombre,
            peso_actual: datosUsuario.peso,
            altura: datosUsuario.altura,
            edad: datosUsuario.edad,
            genero: datosUsuario.sexo,
            actividad: datosUsuario.actividad,
            updated_at: new Date().toISOString(),
          })
          .eq('id', usuarioId);

        if (updateError) throw updateError;
      } else {
        // Crear nuevo usuario
        const { data: nuevoUsuario, error: insertError } = await supabase
          .from('usuarios')
          .insert([
            {
              email,
              nombre,
              peso_actual: datosUsuario.peso,
              altura: datosUsuario.altura,
              edad: datosUsuario.edad,
              genero: datosUsuario.sexo,
              actividad: datosUsuario.actividad,
            },
          ])
          .select('id')
          .single();

        if (insertError) throw insertError;
        usuarioId = nuevoUsuario.id;
      }

      // 2. Registrar el cálculo de IMC
      const { error: imcError } = await supabase
        .from('registros_imc')
        .insert([
          {
            usuario_id: usuarioId,
            peso: datosUsuario.peso,
            altura: datosUsuario.altura,
            imc: resultado.imc,
            categoria: resultado.categoria,
            plan_recomendado: plan,
            calorias_recomendadas: resultado.calorias,
          },
        ]);

      if (imcError) throw imcError;

      // 3. Registrar peso en historial
      const { error: pesoError } = await supabase
        .from('historial_peso')
        .insert([
          {
            usuario_id: usuarioId,
            peso: datosUsuario.peso,
          },
        ]);

      if (pesoError) throw pesoError;

      setMensaje({
        tipo: 'exito',
        texto: `Registro guardado. Hola ${nombre}, tu IMC es ${resultado.imc.toFixed(1)} (${resultado.categoria})`,
      });

      // Limpiar formulario
      setEmail('');
      setNombre('');

      // Callback
      if (onGuardar) {
        setTimeout(onGuardar, 2000);
      }
    } catch (err: any) {
      console.error('Error al guardar:', err);
      setMensaje({
        tipo: 'error',
        texto: `Error al guardar: ${err.message || "Intenta de nuevo"}`,
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      <h3 className="mb-2 text-xl font-semibold text-ink">Guardar tu registro</h3>
      <p className="mb-6 text-sm text-muted">
        Ingresa tus datos para guardar tu registro de IMC y recibir seguimiento personalizado.
      </p>

      <form onSubmit={handleGuardar} className="space-y-4">
        {/* Email */}
        <div className="relative">
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder=" "
            className="peer w-full rounded-xl border border-line bg-white px-4 pb-2 pt-5 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand-light"
            disabled={cargando}
          />
          <label
            htmlFor="email"
            className="pointer-events-none absolute left-4 top-3.5 text-sm text-muted transition-all peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-brand"
          >
            Email
          </label>
        </div>

        <div className="relative">
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder=" "
            className="peer w-full rounded-xl border border-line bg-white px-4 pb-2 pt-5 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand-light"
            disabled={cargando}
          />
          <label
            htmlFor="nombre"
            className="pointer-events-none absolute left-4 top-3.5 text-sm text-muted transition-all peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-brand"
          >
            Nombre
          </label>
        </div>

        {/* Resumen de Datos */}
        <div className="rounded-xl border border-line bg-surface p-4 text-sm text-ink">
          <h4 className="mb-2 font-semibold text-ink">Resumen a guardar</h4>
          <ul className="space-y-1">
            <li>
              <strong>IMC:</strong> {resultado.imc.toFixed(1)}
            </li>
            <li>
              <strong>Categoría:</strong> {resultado.categoria}
            </li>
            <li>
              <strong>Plan:</strong> {plan.replace('_', ' ').toUpperCase()}
            </li>
            <li>
              <strong>Calorías diarias:</strong> {resultado.calorias} kcal
            </li>
          </ul>
        </div>

        {/* Mensaje */}
        {mensaje && (
          <div
            className={`p-4 rounded-lg ${
              mensaje.tipo === 'exito'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            <p className="font-medium">{mensaje.texto}</p>
          </div>
        )}

        {/* Botón */}
        <button
          type="submit"
          disabled={cargando}
          className="w-full rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {cargando ? "Guardando..." : "Guardar registro"}
        </button>

        <p className="text-center text-xs text-muted">
          Tus datos se guardarán de forma segura en nuestra base de datos.
        </p>
      </form>
    </div>
  );
}
