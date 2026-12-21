"""Knop om een KNMI-testmelding te sturen."""

from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    async_add_entities([KnmiTestButton(entry.entry_id)])


class KnmiTestButton(ButtonEntity):
    """Stuurt een testmelding naar de ingestelde ontvangers."""

    _attr_name = "KNMI testmelding"
    _attr_icon = "mdi:message-alert-outline"

    def __init__(self, entry_id: str) -> None:
        self._attr_unique_id = f"{entry_id}_knmi_test"

    async def async_press(self) -> None:
        await self.hass.data[DOMAIN]["knmi"].async_test("oranje")
