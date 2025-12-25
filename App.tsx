
import React, { useState, useEffect, useRef } from 'react';
import { EVENT_DETAILS, SCHEDULE } from './constants';
import { generateVoiceover, decodeBase64, decodeAudioData } from './services/geminiService';
import Countdown from './components/Countdown';

const ScheduleItem = ({ item, index }: { item: any, index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref}
      className="reveal bg-white p-5 rounded-2xl shadow-sm border-l-4 border-orange-500 flex gap-4 transition-all"
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="text-3xl">{item.icon}</div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-orange-600 font-bold text-sm">{item.time}</span>
          <h4 className="font-bold text-gray-800">{item.title}</h4>
        </div>
        <p className="text-gray-600 text-sm mt-1">{item.description}</p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const staticBlessing = "વાંઢીયાની પવિત્ર ધરતી પર પૂરષાદાદા શ્રી શિવજી દાદાના પાટોત્સવનો આ દિવ્ય અવસર આપણા પાટડીયા પરિવારમાં અતૂટ એકતા અને પરમ આધ્યાત્મિક આનંદ લાવે. દાદાના આશીર્વાદથી આપણો પરિવાર હંમેશા સંપ, સ્નેહ અને ભક્તિના તાંતણે બંધાયેલો રહે તેવી હૃદયપૂર્વકની મંગલ પ્રાર્થના.";

  const mainScript = `॥ શ્રી ગણેશાય નમઃ ॥ ॥ જય શ્રી શિવજી દાદા ॥ સપ્રેમ નમસ્કાર… અમને અતિ આનંદ અને ગૌરવ સાથે આપને જણાવવાનું છે કે આપણા પાટડીયા પરિવારના પૂરષાદાદા શ્રી શિવજી દાદાનું પવિત્ર મંદિર, જે ગુજરાત રાજ્યના કચ્છ જિલ્લાના ભચાઉ તાલુકો વાંઢીયા ગામે સ્થિત છે… ત્યાં દર વર્ષે પરંપરાગત રીતે ઉજવાતો પાટોત્સવ — પહેડી પ્રસંગ મહોત્સવ, આ વર્ષે પણ ભક્તિ, શ્રદ્ધા અને ધામધૂમથી આયોજિત કરવામાં આવ્યો છે… તારીખ… ૧૮/૦૩/૨૦૨૬ તિથિ… ફાગણ વદ ચૌદસ વાર… બુધવાર આ પાવન અવસરે અમારા તમામ પરિવારજનો એકત્રિત થઈ શ્રી શિવજી દાદાનું વિધિવત હવન અને પૂજન કરશે… સાથે સાથે જનરલ મીટિંગ તથા વાર્ષિક હિસાબની ચર્ચા પણ આયોજિત કરવામાં આવશે… ત્યારબાદ સૌ માટે ભોજન પ્રસાદનું આયોજન રહેશે અને આનંદમય વાતાવરણમાં રાસ-ગરબા પણ રમાશે… આ પવિત્ર અને કુટુંબના એકતાભાવને મજબૂત બનાવતા પ્રસંગે આપ તથા આપનું સમગ્ર પરિવાર પધારી શ્રી શિવજી દાદાના આશીર્વાદ પ્રાપ્ત કરો અને પ્રસંગની શોભા વધારો… આપની શુભ ઉપસ્થિતિથી આ પાટોત્સવ વધુ પાવન, સ્મરણિય અને સફળ બનશે… સ્થળ… શ્રી શિવજી દાદાનું મંદિર વાંઢીયા ગામ, તાલુકો ભચાઉ કચ્છ જિલ્લો, ગુજરાત નિમંત્રક… પૂરષાદાદા ઉત્સવ સમિતિ વાંઢીયા`;

  const handleToggleAudio = async () => {
    if (isPlaying) {
      sourceRef.current?.stop();
      setIsPlaying(false);
      return;
    }

    try {
      setLoadingAudio(true);
      const base64 = await generateVoiceover(mainScript);
      if (!base64) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }

      const audioData = decodeBase64(base64);
      const audioBuffer = await decodeAudioData(audioData, audioContextRef.current);
      
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
      
      sourceRef.current = source;
      setIsPlaying(true);
    } catch (err) {
      console.error("Audio Playback Error:", err);
    } finally {
      setLoadingAudio(false);
    }
  };

  return (
    <div className="min-h-screen ganesha-bg pb-12">
      {/* Header section */}
      <div className="bg-red-800 text-white text-center py-4 shadow-md sticky top-0 z-50 flex justify-between items-center px-6">
        <div className="w-10"></div>
        <h1 className="text-sm md:text-xl font-bold tracking-widest flex-1">
          ॥ શ્રી ગણેશાય નમઃ ॥ ॥ જય શ્રી શિવજી દાદા ॥
        </h1>
        <button 
          onClick={handleToggleAudio}
          disabled={loadingAudio}
          className={`p-2 rounded-full transition-all ${isPlaying ? 'bg-orange-500 scale-110' : 'bg-red-700 hover:bg-red-600'}`}
          title={isPlaying ? "Stop Voiceover" : "Listen to Invitation"}
        >
          {loadingAudio ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          )}
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-8">
        {/* Main Invitation Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-orange-400 relative">
          <div className="absolute top-0 left-0 w-16 h-16 border-t-8 border-l-8 border-orange-500 opacity-30"></div>
          <div className="absolute top-0 right-0 w-16 h-16 border-t-8 border-right-8 border-orange-500 opacity-30"></div>
          
          <div className="p-6 md:p-10 text-center">
            <div className="mb-6 flex justify-center">
              <img 
                src="https://picsum.photos/seed/shivji/200/200" 
                alt="Shri Shivji Dada" 
                className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-orange-200 shadow-xl object-cover float-animation"
              />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-orange-800 mb-6">સપ્રેમ નમસ્કાર</h2>
            
            <div className="bg-gradient-to-br from-orange-50 via-white to-red-50 p-6 md:p-8 rounded-2xl border-4 border-double border-orange-300 mb-8 shadow-inner relative overflow-hidden">
              <p className="text-gray-800 leading-[2.2] text-lg md:text-xl font-medium relative z-10 text-justify md:text-center">
                અમને અતિ આનંદ અને ગૌરવ સાથે આપને જણાવવાનું છે કે આપણા <span className="font-bold text-red-800 underline decoration-orange-300 decoration-2 underline-offset-4">{EVENT_DETAILS.familyName}</span> ના <span className="font-bold text-red-800">{EVENT_DETAILS.deity}</span> નું પવિત્ર મંદિર, જે કચ્છ જિલ્લાના ભચાઉ તાલુકાના વાંઢીયા ગામે સ્થિત છે... ત્યાં દર વર્ષે પરંપરાગત રીતે ઉજવાતો 
                <span className="block text-3xl md:text-4xl font-black text-orange-600 my-8 drop-shadow-sm tracking-tight leading-tight">પાટોત્સવ — પહેડી પ્રસંગ મહોત્સવ</span>
                આ વર્ષે પણ ભક્તિ, શ્રદ્ધા અને ધામધૂમથી આયોજિત કરવામાં આવ્યો છે.
              </p>
            </div>

            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-left"><p className="text-xs text-orange-600 font-bold uppercase">તારીખ</p><p className="text-lg font-bold text-gray-800">{EVENT_DETAILS.date}</p></div>
                <div className="text-left"><p className="text-xs text-orange-600 font-bold uppercase">તિથિ</p><p className="text-lg font-bold text-gray-800">{EVENT_DETAILS.tithi}</p></div>
                <div className="text-left"><p className="text-xs text-orange-600 font-bold uppercase">વાર</p><p className="text-lg font-bold text-gray-800">{EVENT_DETAILS.day}</p></div>
                <div className="text-left"><p className="text-xs text-orange-600 font-bold uppercase">સમય</p><p className="text-lg font-bold text-gray-800">સવારે ૮:૦૦ થી</p></div>
              </div>
            </div>

            <Countdown />

            {/* Static Devotional Quote */}
            <div className="mt-8 mb-4">
              <div className="bg-orange-100/50 p-8 rounded-2xl border-x-4 border-orange-300 relative">
                <span className="absolute top-2 left-4 text-4xl text-orange-300 opacity-50">“</span>
                <p className="text-gray-800 italic text-lg leading-relaxed font-medium">
                  {staticBlessing}
                </p>
                <span className="absolute bottom-2 right-4 text-4xl text-orange-300 opacity-50 rotate-180">“</span>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule / Itinerary with Animations */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-2">
            <span className="bg-red-800 text-white px-3 py-1 rounded-lg">📋</span> કાર્યક્રમની રૂપરેખા
          </h3>
          <div className="space-y-4">
            {SCHEDULE.map((item, index) => (
              <ScheduleItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Location Section */}
        <div className="mt-12 bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">📍 સ્થળ વિગત</h3>
          <p className="text-gray-700 mb-4 text-lg">{EVENT_DETAILS.location}</p>
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-100 border border-orange-100">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116843.51368297759!2d70.470559!3d23.238473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3951336c53556d77%3A0x67397e5d8789ef23!2sVandhiya%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" title="Vandhiya Location Map"
              ></iframe>
          </div>
        </div>

        {/* RSVP/Closing */}
        <div className="mt-12 text-center text-gray-800 bg-orange-100 p-8 rounded-3xl border-2 border-orange-200">
          <p className="text-xl font-medium mb-4 leading-relaxed">
            આ પવિત્ર અને કુટુંબના એકતાભાવને મજબૂત બનાવતા પ્રસંગે આપ તથા આપનું સમગ્ર પરિવાર પધારી શ્રી શિવજી દાદાના આશીર્વાદ પ્રાપ્ત કરો અને પ્રસંગની શોભા વધારો...
          </p>
          <div className="mt-8 space-y-2">
            <p className="text-xs font-bold text-orange-700 uppercase tracking-widest">નિમંત્રક</p>
            <p className="text-2xl font-bold text-red-900">{EVENT_DETAILS.organizer}</p>
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-500 text-xs pb-8">
          <p>© 2026 Patadiya Parivar - વાંઢીયા પાટોત્સવ</p>
          <p className="mt-1">શ્રી શિવજી દાદાની કૃપા કાયમ રહે.</p>
        </footer>
      </div>

      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <a 
          href="https://maps.app.goo.gl/your-link-here" 
          target="_blank" rel="noopener noreferrer"
          className="bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all flex items-center justify-center scale-110 active:scale-95"
          title="Open in Maps"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default App;
