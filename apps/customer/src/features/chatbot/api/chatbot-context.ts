import "server-only";

import {
  reservationExperiences,
  regularGuestOptions,
  privateDiningGuestOptions,
  partyHallGuestOptions,
  reservationTimeOptions,
} from "@/features/reservations/config/reservation-config";

import { getChatbotMenu } from "@/features/chatbot/api/chatbot-menu";
import { getRestaurantSettings } from "@/features/settings/api/apiSettings";
import { getReservationSettings } from "@/features/reservations/api/apiReservations";

export type ChatbotContext = {
  restaurant: {
    deliveryFee: number;
    minimumOrderAmount: number;
    taxRate: number;
  };
  operatingHours: {
    openingTime: string;
    closingTime: string;
    reservationDuration: number;
  };
  menu: {
    name: string;
    price: number;
    description: string | null;
    ingredients: string | null;
    dietaryType: string | null;
    category: string | null;
    cuisine: string | null;
  }[];
  reservations: {
    experiences: {
      name: string;
      description: string;
      guestOptions: string[];
    }[];
    regularTable: {
      guestOptions: string[];
    };
    availableTimeOptions: string[];
  };
};

export async function getChatbotContext(): Promise<ChatbotContext> {
  const [menuItems, restaurantSettings, reservationSettings] =
    await Promise.all([
      getChatbotMenu(),
      getRestaurantSettings(),
      getReservationSettings(),
    ]);

  return {
    restaurant: {
      deliveryFee: restaurantSettings.deliveryFee,
      minimumOrderAmount: restaurantSettings.minimumOrderAmount,
      taxRate: restaurantSettings.taxRate,
    },

    operatingHours: {
      openingTime: reservationSettings.openingTime,
      closingTime: reservationSettings.closingTime,
      reservationDuration: reservationSettings.reservationDuration,
    },

    menu: menuItems,

    reservations: {
      experiences: reservationExperiences.map((experience) => ({
        name: experience.title,
        description: experience.description,
        guestOptions:
          experience.id === "private-dining"
            ? privateDiningGuestOptions.map((option) => option.label)
            : partyHallGuestOptions.map((option) => option.label),
      })),

      regularTable: {
        guestOptions: regularGuestOptions.map((option) => option.label),
      },

      availableTimeOptions: reservationTimeOptions.map(
        (option) => option.label,
      ),
    },
  };
}
