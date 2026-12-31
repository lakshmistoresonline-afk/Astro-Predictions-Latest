"""
Multi-System Astrology Engine for Astrovision.
Calculates Western Tropical Placements, Major Aspects, Chinese Zodiac Animals & 5-Element Balance.
"""
from typing import Dict, Any, List

CHINESE_ZODIAC_ANIMALS = [
    "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
    "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"
]

FIVE_ELEMENTS = ["Wood", "Fire", "Earth", "Metal", "Water"]

class WesternEngine:
    """
    WesternEngine calculates Tropical zodiac placements, house systems,
    major aspects, and Chinese Zodiac / BaZi animal sign data.
    """

    ASPECTS = [
        {"name": "Conjunction", "angle": 0, "orb": 8},
        {"name": "Sextile", "angle": 60, "orb": 6},
        {"name": "Square", "angle": 90, "orb": 8},
        {"name": "Trine", "angle": 120, "orb": 8},
        {"name": "Opposition", "angle": 180, "orb": 8}
    ]

    @classmethod
    def calculate_aspects(cls, positions: dict) -> list:
        planet_names = list(positions.keys())
        aspects_found = []

        for i in range(len(planet_names)):
            for j in range(i + 1, len(planet_names)):
                p1 = planet_names[i]
                p2 = planet_names[j]
                lon1 = positions[p1].get("longitude", 0.0) if isinstance(positions[p1], dict) else 0.0
                lon2 = positions[p2].get("longitude", 0.0) if isinstance(positions[p2], dict) else 0.0

                diff = abs(lon1 - lon2)
                if diff > 180:
                    diff = 360 - diff

                for asp in cls.ASPECTS:
                    if abs(diff - asp["angle"]) <= asp["orb"]:
                        aspects_found.append({
                            "planet1": p1,
                            "planet2": p2,
                            "aspect": asp["name"],
                            "orb": round(abs(diff - asp["angle"]), 2)
                        })
        return aspects_found

    @classmethod
    def calculate_chinese_zodiac(cls, year: int) -> Dict[str, str]:
        """Calculates Chinese Zodiac Animal Sign and Fixed Element."""
        offset = (year - 4) % 12
        animal = CHINESE_ZODIAC_ANIMALS[offset]
        elem_offset = ((year - 4) % 10) // 2
        element = FIVE_ELEMENTS[elem_offset]
        return {
            "animal_sign": animal,
            "element": element,
            "description": f"{element} {animal}"
        }
