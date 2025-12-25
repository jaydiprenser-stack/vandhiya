
import React from 'react';
import { EventActivity } from './types';

export const EVENT_DETAILS = {
  familyName: "પાટડીયા પરિવાર",
  deity: "પૂરષાદાદા શ્રી શિવજી દાદા",
  location: "શ્રી શિવજી દાદાનું મંદિર, વાંઢીયા ગામ, તા. ભચાઉ, જી. કચ્છ",
  date: "18/03/2026",
  tithi: "ફાગણ વદ ચૌદસ",
  day: "બુધવાર",
  organizer: "પૂરષાદાદા ઉત્સવ સમિતિ વાંઢીયા"
};

export const SCHEDULE: EventActivity[] = [
  {
    time: "સવારે ૮:૦૦",
    title: "શ્રી શિવજી દાદાનું વિધિવત હવન",
    description: "પરંપરાગત રીતે દાદાના હવનમાં આહુતિ આપી પૂજા અર્ચના કરવામાં આવશે.",
    icon: "🔥"
  },
  {
    time: "સવારે ૧૧:૦૦",
    title: "જનરલ મીટિંગ",
    description: "પરિવારના સભ્યો સાથે મળીને વાર્ષિક હિસાબની ચર્ચા અને આયોજન કરશે.",
    icon: "🤝"
  },
  {
    time: "બપોરે ૧૨:૩૦",
    title: "ભોજન પ્રસાદ",
    description: "સમસ્ત પરિવાર માટે શુદ્ધ સાત્વિક ભોજનનું આયોજન રહેશે.",
    icon: "🍽️"
  },
  {
    time: "સાંજે ૪:૦૦",
    title: "રાસ-ગરબા",
    description: "ભક્તિમય વાતાવરણમાં દાદાના સાનિધ્યમાં રાસ-ગરબાની રમઝટ.",
    icon: "💃"
  }
];
