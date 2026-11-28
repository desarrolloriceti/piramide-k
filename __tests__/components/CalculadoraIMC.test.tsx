/**
 * Tests para CalculadoraIMC.tsx
 * Verificar que el componente cumple con los requisitos de desarrollo
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CalculadoraIMC from '@/components/CalculadoraIMC';

describe('CalculadoraIMC Component', () => {
  describe('Renderizado y UI', () => {
    it('debe renderizar el título y descripción', () => {
      render(<CalculadoraIMC />);
      expect(screen.getByText('Calculadora de IMC')).toBeInTheDocument();
      expect(screen.getByText(/Ingresa tus datos para calcular/i)).toBeInTheDocument();
    });

    it('debe tener todos los campos de entrada', () => {
      render(<CalculadoraIMC />);
      expect(screen.getByLabelText(/Peso \(kg\)/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Altura \(metros\)/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Edad \(años\)/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Género/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Nivel de Actividad/i)).toBeInTheDocument();
    });

    it('debe tener botón para calcular', () => {
      render(<CalculadoraIMC />);
      expect(screen.getByRole('button', { name: /Calcular IMC/i })).toBeInTheDocument();
    });
  });

  describe('Validación de Datos', () => {
    it('debe mostrar error si peso es vacío', async () => {
      render(<CalculadoraIMC />);
      const button = screen.getByRole('button', { name: /Calcular IMC/i });

      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Ingresa un peso válido/i)).toBeInTheDocument();
      });
    });

    it('debe mostrar error si altura es vacía', async () => {
      render(<CalculadoraIMC />);

      const pesoInput = screen.getByLabelText(/Peso \(kg\)/i);
      fireEvent.change(pesoInput, { target: { value: '70' } });

      const button = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Ingresa una altura válida/i)).toBeInTheDocument();
      });
    });

    it('debe mostrar error si sexo no es seleccionado', async () => {
      render(<CalculadoraIMC />);

      fireEvent.change(screen.getByLabelText(/Peso \(kg\)/i), {
        target: { value: '70' },
      });
      fireEvent.change(screen.getByLabelText(/Altura \(metros\)/i), {
        target: { value: '1.75' },
      });
      fireEvent.change(screen.getByLabelText(/Edad \(años\)/i), {
        target: { value: '30' },
      });

      const button = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Selecciona tu género/i)).toBeInTheDocument();
      });
    });

    it('debe mostrar error si edad es inválida', async () => {
      render(<CalculadoraIMC />);

      fireEvent.change(screen.getByLabelText(/Peso \(kg\)/i), {
        target: { value: '70' },
      });
      fireEvent.change(screen.getByLabelText(/Altura \(metros\)/i), {
        target: { value: '1.75' },
      });
      fireEvent.change(screen.getByLabelText(/Edad \(años\)/i), {
        target: { value: '150' },
      });
      fireEvent.change(screen.getByLabelText(/Género/i), {
        target: { value: 'hombre' },
      });

      const button = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Ingresa una edad válida/i)).toBeInTheDocument();
      });
    });
  });

  describe('Cálculo de IMC', () => {
    it('debe calcular IMC correctamente para peso normal', async () => {
      render(<CalculadoraIMC />);

      // Dato: Hombre, 70kg, 1.75m = IMC 22.86 (Normal)
      fireEvent.change(screen.getByLabelText(/Peso \(kg\)/i), {
        target: { value: '70' },
      });
      fireEvent.change(screen.getByLabelText(/Altura \(metros\)/i), {
        target: { value: '1.75' },
      });
      fireEvent.change(screen.getByLabelText(/Edad \(años\)/i), {
        target: { value: '30' },
      });
      fireEvent.change(screen.getByLabelText(/Género/i), {
        target: { value: 'hombre' },
      });

      const button = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/22\.8/)).toBeInTheDocument();
        expect(screen.getByText(/Normal/)).toBeInTheDocument();
      });
    });

    it('debe calcular IMC correctamente para sobrepeso', async () => {
      render(<CalculadoraIMC />);

      // Dato: Mujer, 90kg, 1.60m = IMC 35.15 (Obeso)
      fireEvent.change(screen.getByLabelText(/Peso \(kg\)/i), {
        target: { value: '90' },
      });
      fireEvent.change(screen.getByLabelText(/Altura \(metros\)/i), {
        target: { value: '1.60' },
      });
      fireEvent.change(screen.getByLabelText(/Edad \(años\)/i), {
        target: { value: '35' },
      });
      fireEvent.change(screen.getByLabelText(/Género/i), {
        target: { value: 'mujer' },
      });

      const button = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Obeso/)).toBeInTheDocument();
      });
    });
  });

  describe('Resultado y Interacción', () => {
    it('debe mostrar resultado cuando el cálculo es exitoso', async () => {
      render(<CalculadoraIMC />);

      fireEvent.change(screen.getByLabelText(/Peso \(kg\)/i), {
        target: { value: '70' },
      });
      fireEvent.change(screen.getByLabelText(/Altura \(metros\)/i), {
        target: { value: '1.75' },
      });
      fireEvent.change(screen.getByLabelText(/Edad \(años\)/i), {
        target: { value: '30' },
      });
      fireEvent.change(screen.getByLabelText(/Género/i), {
        target: { value: 'hombre' },
      });

      const button = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Tu Resultado de IMC/i)).toBeInTheDocument();
      });
    });

    it('debe permitir ver alimentos permitidos', async () => {
      render(<CalculadoraIMC />);

      // Calcular primero
      fireEvent.change(screen.getByLabelText(/Peso \(kg\)/i), {
        target: { value: '70' },
      });
      fireEvent.change(screen.getByLabelText(/Altura \(metros\)/i), {
        target: { value: '1.75' },
      });
      fireEvent.change(screen.getByLabelText(/Edad \(años\)/i), {
        target: { value: '30' },
      });
      fireEvent.change(screen.getByLabelText(/Género/i), {
        target: { value: 'hombre' },
      });

      const calcButton = screen.getByRole('button', { name: /Calcular IMC/i });
      fireEvent.click(calcButton);

      await waitFor(() => {
        expect(screen.getByText(/Tu Resultado de IMC/i)).toBeInTheDocument();
      });

      // Luego mostrar alimentos
      const alimentosButton = screen.getByRole('button', {
        name: /Ver Alimentos Permitidos/i,
      });
      fireEvent.click(alimentosButton);

      await waitFor(() => {
        expect(screen.getByText(/Alimentos Permitidos/i)).toBeInTheDocument();
      });
    });
  });
});
