import unittest
from scripts.figures.photoelectric import stopping_voltage, threshold_nm


class PhotoelectricTests(unittest.TestCase):
    def test_cesium_threshold_and_cutoff(self):
        threshold = threshold_nm(2.14)
        self.assertAlmostEqual(threshold, 579.44, places=2)
        self.assertIsNone(stopping_voltage(threshold + 1, 2.14))
        self.assertAlmostEqual(stopping_voltage(threshold, 2.14), 0)
        self.assertAlmostEqual(stopping_voltage(250, 2.14), 2.82)
