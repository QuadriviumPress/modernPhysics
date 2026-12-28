"""Photon energies in eV, wavelengths in nm, retarding potentials in volts."""


def threshold_nm(work_function):
    return 1240 / work_function


def stopping_voltage(wavelength, work_function):
    if wavelength > threshold_nm(work_function):
        return None  # no emitted electrons
    return max(0, 1240 / wavelength - work_function)
