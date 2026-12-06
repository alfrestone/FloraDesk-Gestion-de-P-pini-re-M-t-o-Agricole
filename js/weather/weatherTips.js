// Returns one advice sentence based on the weather conditions
export function get_farming_tip(temp, rain_chance, rain_now) {

    if (rain_chance > 50 || rain_now > 0) {
        return "💧 Conseil : Risque de pluie, réduisez l'arrosage extérieur.";
    }

    if (temp > 30) {
        return "💧 Conseil : Forte chaleur, arrosez tôt le matin ou le soir.";
    }

    if (temp < 10) {
        return "💧 Conseil : Températures fraîches, réduisez l'apport en eau.";
    }

    return "💧 Conseil : Conditions optimales pour l'arrosage habituel.";
}