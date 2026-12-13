#!/usr/bin/env python3
"""Vals navideño original para ambientar el sitio de Martha Martínez.
Caja de música + celesta, arpa en vals, cuerdas, campanas y cascabeles suaves.
32 compases en 3/4 (A A' B A) pensados para repetirse sin corte.
Uso: python3 vals_navidad.py SALIDA_SIN_EXTENSION
"""
import subprocess, sys
import numpy as np, pretty_midi as pm, soundfile as sf

BPM = 92
BEAT = 60 / BPM
BAR = 3 * BEAT
N = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def nota(s):  # "F#6" -> MIDI
    alt = 1 if '#' in s else (-1 if 'b' in s[1:] else 0)
    return 12 * (int(s[-1]) + 1) + N[s[0]] + alt


ACORDES = {'C': 'C E G', 'Am': 'A C E', 'F': 'F A C', 'G': 'G B D', 'Em': 'E G B', 'Dm': 'D F A',
           'D7': 'D F# A C', 'G7': 'G B D F'}

# (acorde, melodía como [(nota, duración en tiempos)]) — composición original
A = [('C', [('E5', 1), ('G5', 1), ('C6', 1)]), ('Am', [('B5', 1.5), ('A5', .5), ('E5', 1)]),
     ('F', [('F5', 1), ('A5', 1), ('C6', 1)]), ('G', [('B5', 1), ('A5', 1), ('G5', 1)]),
     ('C', [('E5', 1), ('G5', 1), ('E6', 1)]), ('Em', [('D6', 1.5), ('B5', .5), ('G5', 1)]),
     ('F', [('A5', 1), ('F5', 1), ('A5', 1)]), ('G', [('G5', 2), ('D5', 1)])]
A2 = [('C', [('E5', 1), ('G5', 1), ('C6', 1)]), ('Am', [('B5', 1.5), ('A5', .5), ('E5', 1)]),
      ('F', [('F5', 1), ('A5', 1), ('D6', 1)]), ('G', [('C6', 1), ('B5', 1), ('G5', 1)]),
      ('Em', [('G5', 1), ('B5', 1), ('E6', 1)]), ('Am', [('D6', 1), ('C6', 1), ('A5', 1)]),
      ('G7', [('D6', 1.5), ('B5', .5), ('G5', 1)]), ('C', [('C6', 3)])]
B = [('F', [('A5', 1), ('C6', 1), ('F6', 1)]), ('C', [('E6', 1.5), ('D6', .5), ('C6', 1)]),
     ('Dm', [('D6', 1), ('F6', 1), ('A5', 1)]), ('G', [('B5', 3)]),
     ('Am', [('C6', 1), ('E6', 1), ('A6', 1)]), ('Em', [('G6', 1.5), ('E6', .5), ('B5', 1)]),
     ('D7', [('F#6', 1), ('C6', 1), ('A5', 1)]), ('G7', [('B5', 1), ('D6', 1), ('F6', 1)])]
FORMA = [('A', A), ('A2', A2), ('B', B), ('A', A)]


def generar(midi_path):
    mid = pm.PrettyMIDI(initial_tempo=BPM)
    caja = pm.Instrument(10, name='Caja de musica')
    celesta = pm.Instrument(8, name='Celesta')
    glock = pm.Instrument(9, name='Glockenspiel')
    arpa = pm.Instrument(46, name='Arpa')
    cuerdas = pm.Instrument(49, name='Cuerdas')
    campanas = pm.Instrument(14, name='Campanas')
    perc = pm.Instrument(0, is_drum=True, name='Cascabeles')

    def tocar(inst, p, ini, dur, vel):
        inst.notes.append(pm.Note(velocity=int(vel), pitch=p, start=ini, end=ini + dur))

    c = 0
    for nombre, seccion in FORMA:
        for ac, mel in seccion:
            t0 = c * BAR
            tonos = [nota(x + '3') % 12 for x in ACORDES[ac].split()]
            raiz = 36 + tonos[0] if tonos[0] >= 4 else 48 + tonos[0]
            # Arpa en vals: bajo en el 1, acorde en el 2 y el 3
            tocar(arpa, raiz, t0, BEAT * 1.6, 62)
            triada = sorted(60 + (x - 60) % 12 for x in [t + 60 for t in tonos[:3]])
            for k in (1, 2):
                for p in triada:
                    tocar(arpa, p, t0 + k * BEAT, BEAT * .9, 40)
            # Cuerdas suaves todo el compás
            for p in sorted(55 + (t - 55) % 12 for t in tonos[:3]):
                tocar(cuerdas, p, t0, BAR, 34 if nombre != 'B' else 42)
            tocar(cuerdas, raiz + 12, t0, BAR, 30)
            # Melodía
            b = 0
            for n, d in mel:
                p = nota(n)
                lead = celesta if nombre == 'B' else caja
                tocar(lead, p, t0 + b * BEAT, d * BEAT * .95, 88)
                if nombre in ('A2', 'B'):
                    tocar(glock, p + 12, t0 + b * BEAT, d * BEAT * .6, 34)
                b += d
            # Cascabeles (pandereta) muy suaves en el 2 y el 3
            for k in (1, 2):
                tocar(perc, 54, t0 + k * BEAT, .1, 26 if nombre != 'B' else 34)
            # Campanas al inicio de cada sección
            if c % 8 == 0:
                tocar(campanas, nota('C5') if nombre != 'B' else nota('F5'), t0, BAR * 2, 50)
            c += 1
    mid.instruments += [caja, celesta, glock, arpa, cuerdas, campanas, perc]
    mid.write(midi_path)
    return c * BAR


def main(salida):
    largo = generar(salida + '.mid')
    sf2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
    subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', '44100', '-F', salida + '_raw.wav', sf2, salida + '.mid'],
                   check=True, capture_output=True)
    audio, sr = sf.read(salida + '_raw.wav')
    n = int(round(largo * sr))
    if len(audio) < n:
        audio = np.vstack([audio, np.zeros((n - len(audio), audio.shape[1]))])
    cuerpo, cola = audio[:n].copy(), audio[n:]
    # La cola (resonancias del final) se suma al inicio para que el bucle no tenga corte
    cuerpo[:len(cola)] += cola[:n]
    sf.write(salida + '_loop.wav', cuerpo, sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', salida + '_loop.wav',
                    '-af', 'loudnorm=I=-20:TP=-2', '-ac', '2', '-b:a', '96k', salida + '.mp3'], check=True)
    print('Duración', round(largo, 1), 's ->', salida + '.mp3')


if __name__ == '__main__':
    main(sys.argv[1])
