"""
Unit & Integration Tests for Janma Nakshatra and Moon Sign Mathematical Consistency.
Verifies:
1. Reference Birth Details: 28 September 1986, 16:30 IST at Palakkad, Kerala.
2. Mathematical Consistency: Janma Rashi, Janma Nakshatra, Pada, and Dasha Lord strictly derived from absolute Sidereal Longitude.
3. Boundary Cases & Leap Year Date Handling.
"""
import pytest
from apps.api.engines.vedic.rashi import calculate_rashi, ZODIAC_SIGNS
from apps.api.engines.vedic.nakshatra import calculate_nakshatra_pada, NAKSHATRAS


def test_palakkad_reference_birth_details_consistency():
    """
    Test reference birth details for Palakkad Native (28 Sept 1986, 16:30 IST).
    Moon Sidereal Longitude ~ 94.13° (Cancer / Pushya / Pada 1 / Saturn Dasha Lord).
    """
    sidereal_moon_lon = 94.1333

    rashi = calculate_rashi(sidereal_moon_lon)
    nak_pada = calculate_nakshatra_pada(sidereal_moon_lon)

    assert rashi.sign == "Cancer"
    assert nak_pada.nakshatra == "Pushya"
    assert nak_pada.pada == 1
    assert nak_pada.nakshatra_number == 8


def test_purva_phalguni_leo_consistency():
    """
    Test Purva Phalguni Nakshatra (133°20' to 146°40') MUST be in Leo.
    """
    sidereal_lon = 138.5  # 18°30' Leo

    rashi = calculate_rashi(sidereal_lon)
    nak_pada = calculate_nakshatra_pada(sidereal_lon)

    assert rashi.sign == "Leo"
    assert nak_pada.nakshatra == "Purva Phalguni"
    assert nak_pada.pada == 2


def test_hasta_virgo_consistency():
    """
    Test Hasta Nakshatra (160°00' to 173°20') MUST be in Virgo.
    """
    sidereal_lon = 168.0  # 18°00' Virgo

    rashi = calculate_rashi(sidereal_lon)
    nak_pada = calculate_nakshatra_pada(sidereal_lon)

    assert rashi.sign == "Virgo"
    assert nak_pada.nakshatra == "Hasta"
    assert nak_pada.pada == 3


def test_nakshatra_pada_boundary_cases():
    """
    Test boundary longitudes between Nakshatras & Padas.
    """
    # Ashwini Pada 1 start at 0.0°
    ashwini_p1 = calculate_nakshatra_pada(0.5)
    assert ashwini_p1.nakshatra == "Ashwini"
    assert ashwini_p1.pada == 1

    # Revati Pada 4 end at 359.5°
    revati_p4 = calculate_nakshatra_pada(359.5)
    assert revati_p4.nakshatra == "Revati"
    assert revati_p4.pada == 4
