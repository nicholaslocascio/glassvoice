//! One parameter table shared by native renders, Wasm and the browser.
//! All user inputs are bounded at the API boundary.
use serde::Serialize;

#[derive(Serialize)]
pub struct Spec {
    pub key: &'static str,
    pub label: &'static str,
    pub unit: &'static str,
    pub min: f64,
    pub max: f64,
    pub default: f64,
    pub description: &'static str,
}

macro_rules! controls {
    ($($key:ident: $label:literal,$unit:literal,$min:expr,$max:expr,$init:expr,$hint:literal;)+) => {
        #[repr(usize)]
        #[derive(Debug,Copy,Clone,PartialEq,Eq)]
        pub enum Key { $($key,)+ }
        pub const SPECS:&[Spec]=&[$(Spec{key:stringify!($key),label:$label,unit:$unit,min:$min,max:$max,default:$init,description:$hint},)+];
    }
}

controls! {
    Scan:"MRI posture","",0.,(crate::tract::N_SCAN-1) as f64,1.,"Dresden speaker and sustained sound";
    TongueDrive:"Tongue control","",0.,1.,0.,"Position or fiber activation";
    JawDrive:"Jaw and hyoid control","",0.,1.,0.,"Position or muscle activation";
    MouthDrive:"Mouth control","",0.,1.,0.,"Position or muscle activation";
    PalateDrive:"Soft palate control","",0.,1.,0.,"Opening target or velopharyngeal muscles";
    FoldLayers:"Fold surface","",0.,2.,0.,"Two or three cover points per station. Surface flow integrates the three-level gap between stations";
    FoldDrive:"Fold control","",0.,1.,0.,"Posture or intrinsic laryngeal muscles";
    ChestDrive:"Breath control","",0.,2.,0.,"Pressure support, position, or muscle activation";
    Inhale:"Breathe in","",0.,1.,0.,"Inspiratory effort and abduction";
    Cycle:"Automatic refill","",0.,1.,1.,"Use an inspiratory reflex at the end of a breath";
    Support:"Expiratory pressure","cmH₂O",0.,15.,8.,"Target for the respiratory muscle controller";
    DiaDepth:"Diaphragm descent","mm",-20.,56.,8.,"Positive down from relaxed expiration";
    DomeOffset:"Left − right descent","mm",-20.,20.,0.,"Difference between the two diaphragm targets";
    RibLift:"Rib expansion","mm",-9.,26.,3.,"Positive out from relaxed expiration";
    Diaphragm:"Diaphragm","%",0.,100.,18.,"Contracts downwards to draw in air";
    DiaBalance:"Left − right effort","%",-100.,100.,0.,"Difference in diaphragm excitation. Positive favors the left dome";
    ExternalIC:"External intercostals","%",0.,100.,20.,"Lift and expand the ribs";
    Abdominal:"Abdominal wall","%",0.,100.,8.,"Push the diaphragm upwards";
    InternalIC:"Internal intercostals","%",0.,100.,8.,"Expiratory rib depression";

    FoldSize:"Rest length","mm",8.5,22.5,17.5,"Scale the resting larynx. Larger folds carry more tissue at the same strain (8.5-11.5 mm female, 14-20 mm male)";
    FoldLength:"Fold length","mm",12.5,19.5,15.,"Stretch raises longitudinal stiffness";
    FoldGap:"Medial gap","mm",-0.6,5.,0.24,"Negative values press the folds together";
    RearGap:"Posterior gap","mm",0.,6.,0.24,"Air leak behind the membranous folds";
    Thickness:"Medial thickness","mm",1.85,4.4,3.,"Depth of tissue exposed to pressure";
    Asymmetry:"Left–right stiffness offset","%",-30.,30.,0.,"Opposite stiffness changes on the two sides";
    CT:"Cricothyroid","%",0.,100.,22.,"Tilts the thyroid cartilage and lengthens the folds";
    TA:"Thyroarytenoid","%",0.,100.,34.,"Shortens and thickens the folds";
    LCA:"Lateral cricoarytenoid","%",0.,100.,64.,"Rotates the vocal processes inward";
    IA:"Interarytenoids","%",0.,100.,84.,"Draw the arytenoids together at the back";
    PCA:"Posterior cricoarytenoid","%",0.,100.,0.,"Opens the folds for breathing";

    TongueX:"Body advance","mm",-14.,14.,0.,"Translate the tongue body toward the teeth";
    TongueY:"Dorsum lift","mm",-16.,16.,0.,"Raise the middle of the tongue";
    TipX:"Tip advance","mm",-15.,12.,0.,"Move the tip towards the incisors";
    TipY:"Tip lift","mm",-12.,17.,0.,"Lift the blade towards the alveolar ridge";
    RootX:"Root advance","mm",-12.,13.,0.,"Draw the base away from the pharyngeal wall";
    Groove:"Central groove","mm",0.,8.,0.,"Depress the midline between the tongue edges";
    GGP:"Genioglossus · posterior","%",0.,100.,0.,"Draw the root toward the mandible";
    GGM:"Genioglossus · middle","%",0.,100.,0.,"Draw the middle of the tongue down and forward";
    GGA:"Genioglossus · anterior","%",0.,100.,0.,"Bend the blade down toward the mandibular spine";
    Stylo:"Styloglossus","%",0.,100.,0.,"Lift and retract the lateral tongue";
    Hyo:"Hyoglossus","%",0.,100.,0.,"Draw the lateral tongue down and back";
    SL:"Superior longitudinal","%",0.,100.,0.,"Shorten the dorsal fibers and curl the tip up";
    IL:"Inferior longitudinal","%",0.,100.,0.,"Shorten the underside and curl the tip down";
    Trans:"Transversus","%",0.,100.,0.,"Narrow and lengthen the tongue";
    Vert:"Verticalis","%",0.,100.,0.,"Flatten and broaden the tongue";

    Jaw:"Jaw opening","mm",-7.,20.,0.,"Extra interincisal opening relative to the scan";
    HyoidX:"Hyoid advance","mm",-11.,13.,0.,"Advance the tongue base attachment";
    HyoidY:"Hyoid lift","mm",-10.,14.,0.,"Lift the tongue base. The hyoid rides up if the rising thyroid cartilage contacts it";
    LipGap:"Lip opening","mm",-22.,18.,0.,"Change vertical lip separation relative to the scan";
    LipRound:"Lip rounding","%",-60.,80.,0.,"Narrow the mouth horizontally";
    Protrude:"Lip protrusion","mm",-4.,13.,0.,"Extend the mouth end of the tract";
    Velum:"Nasal port","mm²",0.,100.,0.,"Area connecting the pharynx to the nose";
    PalateBalance:"Opening bias","%",-90.,90.,0.,"Move the aperture toward one side while preserving the total target area";
    PalateBow:"Palatal arch","mm",-3.,4.,0.,"Bend the middle of the velum without prescribing the edge gap";
    Larynx:"Larynx lift","mm",-10.,10.,0.,"A raised larynx shortens the pharynx";
    Epilarynx:"Epilarynx narrowing","%",0.,75.,0.,"Constrict the tube just above the folds";
    Masseter:"Masseter","%",0.,100.,0.,"Elevate the jaw";
    Temporalis:"Temporalis","%",0.,100.,0.,"Raise the jaw at the coronoid process";
    Digastric:"Anterior digastric","%",0.,100.,0.,"Lower the jaw and pull the hyoid toward the chin";
    Orbicularis:"Orbicularis oris","%",0.,100.,0.,"Close and round the lips";
    Pucker:"Orbicularis · peripheral","%",0.,100.,0.,"Protrude and narrow the lips";
    Risorius:"Risorius","%",0.,100.,0.,"Draw the corners of the mouth apart";
    Levator:"Levator veli palatini","%",0.,100.,60.,"Lift the soft palate to close the nasal port";
    Palatoglossus:"Palatoglossus","%",0.,100.,0.,"Lower the velum and raise the posterior tongue";
    TensorVeli:"Tensor veli palatini","%",0.,100.,0.,"Tense the palatine aponeurosis across its width";
    Palatopharyngeus:"Palatopharyngeus","%",0.,100.,0.,"Pull down on the velum and draw the pharyngeal wall inward";
    Uvula:"Musculus uvulae","%",0.,100.,0.,"Shorten the midline fibers and thicken the contact pad";
    Constrictor:"Superior constrictor","%",0.,100.,0.,"Move the posterior and lateral throat walls toward the palate";
    Geniohyoid:"Geniohyoid","%",0.,100.,0.,"Draw the hyoid forward and up toward the jaw";
    Suprahyoid:"Mylohyoid","%",0.,100.,0.,"Lift the hyoid and the floor of the mouth";
    Stylohyoid:"Stylohyoid","%",0.,100.,0.,"Pull the hyoid up and back toward the styloid process";
    Infrahyoid:"Sternohyoid","%",0.,100.,0.,"Draw the hyoid downward";
    Thyrohyoid:"Thyrohyoid","%",0.,100.,0.,"Draw the thyroid cartilage and hyoid together";
    Sternothyroid:"Sternothyroid","%",0.,100.,0.,"Lower the thyroid cartilage";
    Aryepiglottic:"Aryepiglottic","%",0.,100.,0.,"Narrow the entrance to the larynx";
    UpperLift:"Upper lip lift","mm",0.,12.,0.,"Lift the upper rim without moving the lower one";
    LowerLift:"Lower lip lift","mm",0.,12.,0.,"Raise the lower lip toward the upper incisor edge";
    LowerTuck:"Lower lip tuck","mm",0.,7.,0.,"Turn the lower lip inward against the teeth";
    Mentalis:"Mentalis","%",0.,100.,0.,"Raise and evert the lower lip from the chin";
    MarginalLower:"Orbicularis · lower margin","%",0.,100.,0.,"Lift and turn the lower rim inward";
    LabiiSuperioris:"Levator labii superioris","%",0.,100.,0.,"Raise the upper lip";
    AlarLift:"Levator labii superioris alaeque nasi","%",0.,100.,0.,"Raise the medial upper lip beside the nose";
    Trajectory:"Sampled commands","",0.,1.,0.,"Fitted 20 ms gestures already include input smoothing";
    FoldStiffness:"Tissue stiffness","%",45.,150.,100.,"Scale fold elasticity at the same length, posture and muscle drive. 100% is the reference tissue";
    NeckContact:"Larynx contact","",0.,1.,0.,"Couple the tongue root to the moving hyoid. Limit contact with the thyroid and epiglottis and fit the windpipe to the larynx";
    MotorUnits:"Motor unit recruitment","%",0.,100.,0.,"Fraction of CT and TA drive from independently firing motor units. Only active in fold muscle mode";
    LarynxVariation:"Laryngeal drive variation","%",0.,6.,0.,"Relative standard deviation of slow changes in CT and TA effort. Each muscle gets its own input";
    SupportVariation:"Breath target variation","%",0.,8.,0.,"Relative standard deviation of the pressure target. Only active in support mode";
    StripDetail:"Cross-sectional detail","%",0.,100.,0.,"In Moving 3D, retain local tongue and lip openings across the width. Zero returns to uniform expansion";
    ReflexGain:"Stretch feedback gain","×",0.,22.,0.,"Delayed CT and TA response to relative fold stretch. Higher feedback can generate vibrato";
    ReflexDelay:"Reflex delay","ms",40.,100.,55.,"Time from sensed fold length change to a correction in muscle recruitment";
    ReflexLimit:"Reflex effort limit","%",0.,22.,6.,"Maximum change in CT drive imposed by feedback. TA acts in the opposite direction";
    JetGlottis:"3D glottal jet","%",0.,300.,0.,"Aspiration driven by air speed and slit area. Alters the pressure between the trachea and the 3D tract";
    JetMouth:"3D oral jet","%",0.,200.,0.,"Use volume flow through the constriction to excite the channel and nearby obstacle in Moving 3D";
    ConstrictionLoss:"3D contraction loss","%",0.,100.,0.,"Approximate viscous and separation loss through the tightest oral passage in Moving 3D";
    JetLoad:"Jet velocity variation","%",0.,25.,0.,"Perturb the pressure pulling on the fold surfaces during fast flow. Exploratory relative intensity";
    AxialLoss:"Longitudinal loss","%",0.,65.,0.,"Damp relative motion along the three-level fold. Loss factor at the local tissue frequency";
    PinchRight:"Right nostril pinch","%",0.,100.,0.,"Compress the outlet of the right nasal branch. 100% closes this exit";
    PinchLeft:"Left nostril pinch","%",0.,100.,0.,"Compress the outlet of the left nasal branch. Leave the soft palate independent";

    // Keep existing parameter IDs stable for recorded controls and motor traces.
    FoldBulk:"Fold thickness scale","%",75.,150.,100.,"Change medial thickness and tissue mass at the same length. Applies to both position and muscle control";
    RestDescent:"Resting larynx descent","mm",-4.,4.,0.,"Positive lowers the resting larynx, lengthening the tract and shortening the windpipe. Lift is relative to this position";
    PharynxWidth:"Throat width","%",80.,120.,100.,"Transverse width of the lower airway above the larynx, relative to the MRI posture";
    OralWidth:"Mouth cavity width","%",80.,120.,100.,"Transverse width inside the mouth, tapering to the original lip opening";
    NasalWidth:"Nasal passage width","%",80.,120.,100.,"Transverse scaling of the two nasal branches. The sinuses, velum and nose pinch are independent";

    // A microphone control. It has no effect on the simulated breath or anatomy.
    WallSound:"Wall radiation","%",0.,100.,0.,"Moving 3D. Include pressure radiated by the vibrating cheek and throat lining in the microphone";

    // Appended to preserve the indices of every older control and gesture.
    TrillSite:"Trill site","",0.,2.,0.,"Moving 3D only. 0 off, 1 lip margins, 2 tongue tip at the alveolar ridge";
    TrillGap:"Resting gap","mm",-1.,12.,0.2,"Separation of the two surfaces without air pressure. A negative target preloads contact";
    TrillStiffness:"Local stiffness","%",40.,250.,80.,"Restoring stiffness at the soft constriction. A stiffer edge usually vibrates faster";
    TrillMass:"Moving mass","%",60.,200.,100.,"Effective mass of each edge relative to this site’s reference";
    TrillDamping:"Damping","%",2.,80.,6.,"Mechanical loss as a percentage of critical damping for one edge. A higher value can stop the flutter";
    BodyLoad:"TA load share","%",0.,100.,0.,"Experimental. Share of active thyroarytenoid tension carried along the vibrating body with three cover points. The same muscle still pulls on the cartilage";
    FoldTaper:"Fold convergence","°",-18.,18.,0.,"Angle between resting fold faces at the center. Positive narrows the upper edge. Negative narrows the lower edge. With three cover points, thickness changes how far the edges move";
    CoverFlow:"Fold air exchange","%",0.,100.,0.,"Experimental in Moving 3D with three cover points. Gauge pressures load the open fold surfaces and their motion displaces air into the spaces above and below";
    LipJet:"Moving lip jet","%",0.,100.,0.,"Use flow through the vibrating slit and its hydraulic diameter for the lip jet. Zero retains the broad outlet estimate. Only active for a lip trill with oral turbulence enabled.";
    IncisorJet:"Lip and incisor sound","%",0.,100.,0.,"Moving 3D. Let the exiting jet radiate from an exposed lower lip below the upper incisors. Requires oral turbulence.";
    WallLocality:"Local wall motion","%",0.,100.,0.,"Moving 3D. At 0% the airway lining responds to a single average pressure. At 100% eight regions respond to pressure on their own MRI surfaces. The total mobile area stays the same.";
    JetWake:"Downstream jet","%",0.,100.,0.,"Experimental in Moving 3D. Move some aspiration from the fold opening to a fluctuating force just above it. The flow, slit and first airway section determine its strength and time scale.";
    MuscleReach:"Muscle articulation range","%",0.,100.,0.,"Enable full physiological tongue force/tether compliance, pharyngeal constrictor and hyoid airway coupling, and tract-length excursion from a single resting posture.";
    TractMode1:"MRI posture mode 1","%",-100.,100.,0.,"First continuous vocal-tract eigenmode of the 22 MRI postures (front-back pharyngeal/oral tilt). Zero retains the unmorphed Scan geometry.";
    TractMode2:"MRI posture mode 2","%",-100.,100.,0.,"Second continuous vocal-tract eigenmode of the 22 MRI postures (palatal/pharyngeal arch).";
    TractMode3:"MRI posture mode 3","%",-100.,100.,0.,"Third continuous vocal-tract eigenmode of the 22 MRI postures (mid-tract / alveolar-velar shaping).";
    TractMode4:"MRI posture mode 4","%",-100.,100.,0.,"Fourth continuous vocal-tract eigenmode of the 22 MRI postures (anterior/rhotic cavity shaping).";
    TractMode5:"MRI posture mode 5","%",-100.,100.,0.,"Fifth continuous vocal-tract eigenmode of the 22 MRI postures (fine palatal/oral formant focus).";
    TractMode6:"MRI posture mode 6","%",-100.,100.,0.,"Sixth continuous vocal-tract eigenmode of the 22 MRI postures (fine pharyngeal/oral brilliance).";
    TractScale:"Vocal tract length scale","%",60.,115.,100.,"Uniformly scales the 3D vocal-tract length (100% = raw MRI subject length, ~85% = standard 17.2 cm adult male tract, ~72% = 14.8 cm adult female tract on Subject 0).";
    ContactDamping:"Fold contact damping","%",0.,200.,0.,"Viscoelastic mucosal damping during three-cover vocal-fold collision (0% = purely elastic, 100% = critically damped tissue contact).";
    ArticSpeed:"Articulator speed","%",100.,250.,100.,"Scale articulator release speed and vocal-tract area-change rate (100% = legacy slow rate, 180% = crisp human stop release).";
    TractDamping:"Tract acoustic damping","%",0.,200.,0.,"Kirchhoff viscous-thermal boundary-layer and soft mucosal damping plus baffled-piston lip diffraction in Moving 3D (0% = legacy low damping).";
    FoldDamping:"Fold cover damping","%",0.,200.,0.,"Viscoelastic mucosal damping and softer cover collision in the three-cover vocal folds (0% = legacy under-damped inferior cover).";
    JetClarity:"Consonant jet clarity","%",0.,200.,0.,"Physically grounded high-pass and 2.5-6 kHz eddy bandwidth for oral stop-burst and fricative turbulence (0% = legacy 160-2900 Hz channel jet).";
    ReturnPhase:"Glottal return phase","us",0.,500.,0.,"Fant LF mucosal-cover closure return-phase time constant T_a in microseconds (0 = instantaneous legacy shutoff; 45-320 us = natural human modal/conversational voice with pressure-coupled softness).";
    GlottalChink:"Posterior glottal chink","%",0.,100.,0.,"Cartilaginous posterior glottal chink bypass opening (0% = legacy sealed closure, 15-45% = natural breathy female/conversational aspiration, 60-100% = whisper bypass).";
    FalseFolds:"Ventricular folds","%",0.,100.,0.,"Coupled supraglottal ventricular (false) vocal fold oscillator for Kargyraa throat singing (F0/2 subharmonic), gritty rock distortion, death metal growl, and vocal fry (0% = bit-exact off).";
    PlosiveBurst:"Plosive release burst","%",0.,200.,0.,"Velocity-triggered pressure-release stop burst transient and labiodental anterior jet radiation when a tight oral seal snaps open (0% = bit-exact off).";
    PiriformFossa:"Piriform fossae","%",0.,200.,0.,"Passive bilateral laryngopharyngeal piriform-fossa Helmholtz side-branch cavities (station 5, ~3.35 & 4.25 kHz antiresonance dip; 0% = bit-exact off).";
    FormantDamping:"F3/F4 mucosal damping","%",0.,200.,0.,"Hawks-Miller / Fujimura-Lindqvist physiological 1.5-4.5 kHz mucosal and viscous-thermal formant bandwidth broadening in Moving 3D (0% = bit-exact off).";
    SkullBaffle:"Spherical skull baffle","%",0.,200.,0.,"Calibrated 18.8 cm Rayleigh spherical skull baffle step and aperture piston warmth on oral far-field radiation (0% = v35 baseline).";
    AcousticSpace:"Near-field space","%",0.,250.,0.,"Passive near-field torso bounce and quiet vocal-booth early image-source boundary reflections (0% = anechoic free-field, bit-exact off).";
    MucosalRound:"Mucosal closure order","%",0.,200.,0.,"2nd-order critically damped Fant LF mucosal closure transition on ReturnPhase to remove closure slope-kink buzz without inflating open quotient / sub-300 Hz boom (0% = 1st-order v35/v36, bit-exact off).";
    LowFormantDamp:"F1/F2 mucosal damping","%",0.,200.,0.,"Hawks-Miller / Fujimura-Lindqvist physiological F1/F2 (<1.8 kHz) pharyngeal/cheek soft-wall and glottal-chink bandwidth broadening in Moving 3D (0% = bit-exact off).";
    ChinkSync:"Glottal-sync breath","%",0.,200.,0.,"Klatt-style F0-synchronous glottal-open-phase aspiration modulation plus soft-pressure posterior arytenoid relaxation for phrase-final and soft/sad voice (0% = bit-exact off).";
    NasalDamp:"Nasal turbinate damping","%",0.,200.,0.,"Passive soft-mucosa nasal-turbinate high-frequency absorption on nostril radiation in Moving 3D while preserving warm 200-1200 Hz nasal murmurs (0% = bit-exact off).";
    StudioBooth:"Studio booth field","%",0.,200.,0.,"Passive 14-tap prime-spaced damped vocal-booth early image-source field (0.75-38.7 ms, 2-pole 3.2 kHz acoustic-foam absorption, zero feedback; 0% = bit-exact off).";
    Allometry:"Larynx-tract allometry","%",0.,100.,0.,"Smooth C1-continuous physiological coupling from vocal-fold length (FoldSize) to female/small-larynx vocal-tract length, T0-proportional return phase, mucosal contact damping, and posterior glottal chink (0% = bit-exact off).";
    TissueContrast:"Bone-mucosa contrast","%",0.,150.,0.,"Decoupled anatomical wall impedance contrast between bony hard palate/teeth (2.5x) and compliant soft pharynx/cheeks (0.60x) in Moving 3D (0% = legacy TractDamping coupling, bit-exact).";
    OpenSmooth:"Glottal open rounding","%",0.,800.,0.,"Fant LF smooth glottal-opening transition (dA/dt -> 0 at opening t_o) and inertive pulse right-skewing without dulling closure return phase T_a (0% = bit-exact v37).";
    ModalBreath:"Modal chink breath","%",0.,200.,0.,"Linear-in-chink F0-synchronous warm 200-1900 Hz modal breathiness gain pulling sterile HNR toward real human voice without >4 kHz hiss (0% = bit-exact v37).";
    VenaShimmer:"Glottal vena shimmer","%",0.,200.,0.,"Physically grounded cycle-to-cycle (6 ms) turbulent vena-contracta discharge shimmer (+/-2-5%) during voiced flow to break sterile oscillator periodicity (0% = bit-exact off).";
    MicProximity:"Sub-F0 studio rolloff","%",0.,200.,0.,"True +6 dB Rayleigh spherical head baffle balance plus 68 Hz 2nd-order sub-fundamental rumble rolloff strictly below male F0 (0% = bit-exact v37).";
    GlottalInert:"Epilaryngeal inertance","%",0.,600.,0.,"Titze (2008) supraglottal epilaryngeal air-column inertance scaling on the glottal slit momentum equation during adducted phonation for natural aerodynamic pulse skewing and lower PTP (0% = bit-exact v37).";
    EpiRecovery:"Epilarynx Borda recovery","%",0.,100.,0.,"Replaces the 100 cm^2 dummy 3D coupling node with the true anatomical epilarynx station-0 area and length for real Borda-Carnot jet pressure recovery and supraglottal half-section inertance (0% = bit-exact v38).";
    SlitViscRatio:"Slit viscous/inert ratio","%",-95.,300.,0.,"Decouples glottal Poiseuille viscous closure resistance (R ~ 1/A^3) from glottal fluid inertance (L ~ 1/A) relative to GlottalInert (0% = 1:1 coupled v38, bit-exact).";
    GlottalRecovery:"Divergent glottis recovery","%",0.,100.,0.,"Fulcher-Scherer (2011) divergent-glottis partial kinetic pressure recovery (k_in 0.37->0.24, k_ex 1.0->0.72) during adducted modal phonation (0% = bit-exact v38).";
    BaffledRad:"Head-baffled lip R_rad","%",0.,400.,0.,"Flanagan (1972) / Causse (1984) spherical-head baffled acoustic lip radiation resistance inside the coupled 3D modal outlet boundary solve (0% = bit-exact v38).";
    LipRadInert:"Spherical lip L_rad","%",-60.,150.,0.,"Morse-Ingard / Flanagan spherical-head vs infinite-baffle acoustic lip radiation end-correction inertance inside the coupled 3D modal outlet boundary solve (0% = bit-exact v38).";
    WallYield:"Soft-tissue wall yield","%",0.,400.,0.,"Fant-Nord-Branderud (1976) / Story (1995) compliant relaxed pharyngeal and oral wall impedance scaling on the coupled 8-band 3D soft-tissue lining (0% = bit-exact Ishizaka-Flanagan v38).";
    WallResist:"Soft-tissue wall damp","%",-70.,250.,0.,"Independent viscous resistance scaling on the coupled 8-band 3D soft-tissue vocal-tract lining without shifting wall mass/stiffness resonance (0% = bit-exact v38).";
    AirwayAllom:"Subglottal-nasal allom","%",0.,100.,0.,"Smooth female/small-larynx allometric length scaling of the subglottal trachea and bilateral nasal passages coupled from FoldSize (0% = bit-exact v38).";
    CoverShear:"Vocal-fold cover shear","%",-70.,100.,0.,"Vertical lamina-propria shear stiffness offset between inferior, mid, and superior vocal-fold cover masses in the 4-mass biomechanics for richer Titze (1988) mucosal surface wave vertical phase lag (0% = bit-exact v39).";
    PistonMix:"Flanagan piston mix","%",0.,100.,0.,"Closes the residual high-frequency un-diffracted dU/dt leak toward exact Flanagan (1972) ka=1 baffled circular piston lip radiation (0% = bit-exact v39).";
    SubglottalYield:"Subglottal wall yield","%",0.,250.,0.,"Ishizaka-Matsudaira-Kaneko (1976) / Lulich (2011) physiological damped tracheal and bronchial wall compliance reducing narrow subglottal standing-wave notches near F1/F2 (0% = bit-exact v39).";
    TorsoBaffle:"Head+torso baffle step","%",0.,150.,0.,"Shifts the acoustic 4pi->2pi baffle transition from a floating skull (520 Hz) down to the true adult head+torso transition (~270 Hz) with smooth sub-110 Hz far-field rolloff (0% = bit-exact v39).";
    LipDiffract:"Lip-flange ka=1 corner","%",0.,200.,0.,"Monson-Birkholz realistic lip-flange and off-axis head diffraction lowering the mouth radiation ka=1 corner to tame excess >2 kHz brightness without dulling consonants (0% = bit-exact v39).";
    ThermalLoss:"Kirchhoff sqrt(f) loss","%",0.,200.,0.,"Physical Kirchhoff-Helmholtz wet-mucosa viscous-thermal boundary-layer attenuation scaling as sqrt(f) across all 3D vocal-tract acoustic modes (0% = bit-exact v39).";
    LaminaAllom:"Lamina propria allometry","%",0.,150.,0.,"Hirano (1974) / Chan-Titze (1999) smooth C1 vocal-fold lamina propria shear-modulus scaling with FoldSize: softer Reinke's space on smaller folds and firmer vocal ligament on thick baritone folds (0% = bit-exact v39).";
    WhisperAbduct:"PCA-abducted whisper","%",0.,100.,0.,"Anatomical PCA-abducted arytenoid physics (gated strictly on PCA > 74% & LCA < 22%, strictly 0% on all modal speech): restores clear F3/F4 whisper formants and suppresses spurious supraglottal buzz on abducted folds (0% = bit-exact v40).";
    SubLowFloor:"Sub-F0 baffle floor","%",0.,150.,0.,"Relaxes the redundant 82 Hz spherical-head sub-low high-pass filter below baritone F0 (100% = 36 Hz, 150% = bypassed to the single 30 Hz DC filter) restoring missing 80-120 Hz fundamental warmth (0% = bit-exact v42).";
    BoothTail:"Vocal-booth diffuse tail","%",0.,250.,0.,"Passive orthogonal 4-channel Hadamard FDN acoustic-foam absorption tail (RT60 ~135 ms, 2.4 kHz air/foam damping) smoothly extending StudioBooth beyond 38.7 ms (0% = bit-exact v42).";
    BoothDiffuse:"8-ch warm booth FDN","%",0.,500.,0.,"Passive orthogonal 8-channel Hadamard FDN studio-booth diffuse field (19-62 ms prime delays, 1.65 kHz acoustic-foam absorption, RT60 ~180 ms; 0% = bit-exact v43).";
    HeadAllom:"Head-radius baffle","%",0.,200.,0.,"Kuhn (1977) anatomical head-radius Rayleigh spherical baffle scaling (f_baffle ~ c / 2pi R_head) from FoldSize balancing female 120-250 Hz F0 against 1-3 kHz oral projection (0% = bit-exact v43).";
    CardioidProx:"Cardioid mic proximity","%",0.,200.,0.,"Near-field (20 cm) cardioid studio condenser pressure-gradient proximity lift (45-135 Hz) restoring missing sub-120 Hz chest body without muddying >200 Hz (0% = bit-exact v44).";
    PopSilk:"Pop-filter off-axis","%",0.,200.,0.,"Passive studio nylon pop-filter and 15-deg off-axis radiation high-frequency damping (>4.2 kHz) matching studio condenser tilt without dulling speech (0% = bit-exact v44).";
    CloseMicProx:"Close-mic chest body","%",0.,200.,0.,"True 18 cm near-field cardioid studio condenser pressure-gradient proximity (50-309 Hz, f_p = c / 2pi r) restoring rich chest bass and low-F1 vocal warmth (0% = bit-exact v45).";
    PeriodReturn:"Fant R_a period return","%",0.,200.,0.,"Fant (1995) dimensionless glottal return-phase scaling R_a = T_a / T_0 with pitch period T_0 so low-F0 baritone and phrase-final/sad phonation decelerates smoothly without 2-4 kHz buzz (0% = bit-exact v47).";
    BaffleRelief:"Head+torso baffle depth","%",0.,150.,0.,"Chu-Warnock (2002) adult head+neck+torso diffraction baffle step relief relaxing the floating-sphere -5.2 dB cut below 520 Hz to restore natural 250-500 Hz chest/low-F1 resonance (0% = bit-exact v47).";
    ChestRad:"Subglottal chest wall","%",0.,200.,0.,"Sundberg (1983) / Fant (1960) passive subglottal tracheal & sternum wall acoustic radiation (55-195 Hz) driven directly by physical tracheal pressure oscillation during voiced phonation (0% = bit-exact v47).";
    ChestLarynx:"Titze chest TA larynx","%",0.,200.,0.,"Titze & Hunter (2007) physiological TA isometric force capacity and vocalis medial-inferior convergence restoring clean closed-phase chest phonation and rich F1/F2 resonance (0% = bit-exact v48).";
    GlottalTexture:"Glottal open-phase air","%",0.,200.,0.,"Klatt & Klatt (1990) F0-synchronous 1.45-5.2 kHz glottal-open-phase turbulent shear layer injected into the 3D epilarynx PDE to replace sterile metallic harmonics with organic human vocal air (0% = bit-exact v48).";
    OrganicFolds:"Organic fold micro-jitter","%",0.,200.,0.,"Physiological bilateral vocal-fold micro-asymmetry, cycle-to-cycle mucosal tension jitter, and low-pressure phrase-final cover slackening for natural human vocal fry/creak (0% = bit-exact v48).";
    GlottalAir:"Broadband glottal air","%",0.,200.,0.,"Cranen-Schroeter (1995) / Klatt (1990) F0-synchronous broadband (350 Hz-5.2 kHz) glottal-open-phase turbulent jet aspiration injected directly into the 3D epilarynx PDE independent of JetGlottis to match real human inter-harmonic air and vocal warmth (0% = bit-exact v49).";
    GlottalXover:"Glottal HNM crossover","%",0.,150.,0.,"Physical maximum-voiced-frequency (F_mv ~ 1.5-2.1 kHz) glottal-exit crossover replacing periodic >F_mv vocal-fold buzz with exact energy-matched F0-synchronous turbulent glottal jet flow inside the 3D vocal-tract PDE (0% = bit-exact v49).";
    MucosaBand:"Band-limited F2-F4 mucosa","%",0.,200.,0.,"Hawks-Miller (1995) band-limited 1.1-4.8 kHz soft pharyngeal/oral mucosal formant damping (eliminating narrow 10-35 Hz metallic F2-F4 poles while rolling off above 5.2 kHz to keep 5.5-14 kHz /s,f,t/ consonant air razor-crisp; 0% = bit-exact v49).";
    FoldZipper:"Anterior-posterior zipper","%",0.,200.,0.,"Titze (1994) / Birkholz (2011) anatomical anterior-to-posterior vocal-fold resting taper across the 5 longitudinal strips for sequential mucosal zippering closure instead of simultaneous guillotine buzz (0% = bit-exact v49).";
    BreathFlow:"Aerodynamic breath flow","%",0.,200.,0.,"Klatt-Hanson (1990/1997) & Erath-Plesniak (2006) dynamic vocal breathiness & phrase flow: pressure-coupled onset/offset posterior chink relaxation, warm 320-3400 Hz F0-synchronous + closing-vortex glottal air injected into the 3D epilarynx PDE, and smooth respiratory phrase-tail taper (0% = bit-exact v50).";
    VoicingAgility:"Laryngeal voicing agility","%",0.,200.,0.,"Eliminates redundant vocal-fold support double-lag above larynx.rs cartilage dynamics and adds physiological abducted-fold damping during PCA abduction so voicing cuts cleanly in 15-25 ms across /p,t,k,f,s/ and phrase ends (0% = bit-exact v51).";
    SqueezeFilm:"Mucosal squeeze-film","%",0.,200.,0.,"Bhattacharya-Siegmund (2014) / Titze (1994) Reinke's-space viscous mucus squeeze-film collision hysteresis damping elastic cover rebound and spurious closed-phase cover-draw impulse for a quiet, human closed glottal phase (0% = bit-exact v51).";
    OpenGlottisDamp:"Open-phase glottal loss","%",0.,200.,0.,"Fant (1979) / Plumpe-Quatieri-Reynolds (1999) intra-cycle open-phase vocal-tract acoustic truncation into the subglottal trachea (widens B1-B3 dynamically during glottal opening and posterior chink without dulling closed-phase formants or consonants; 0% = bit-exact v52).";
    FemaleTract:"Female pharynx-oral ratio","%",0.,150.,0.,"Fant (1966) / Story (2005) non-uniform female vocal-tract allometry (smoothly gated on small FoldSize < 13.8 mm): narrower/shorter pharynx vs fuller anterior oral cavity and calibrated proximity bass to match real female 0.9-2.5 kHz brilliance without 140-260 Hz boom (0% = bit-exact v52).";
    ConsonantBody:"Consonant air body","%",0.,150.,0.,"Stevens (1998) / Shadle (1990) place-accurate oral fricative/aspiration turbulence bandwidth preserving warm 280-1500 Hz air body on /h,f,th,p,k,sh/ and taming excess >6.5 kHz screech while keeping alveolar sibilants /s,z/ razor-crisp (0% = bit-exact v52).";
    LarynxCavities:"Ventricle & valleculae","%",0.,150.,0.,"Takemoto (2006) & Dang-Honda (1997) passive 3D laryngeal ventricle of Morgagni (station 1) and epiglottic valleculae (station 7) side-branches plus MRI-calibrated 3.6-4.6 kHz piriform fossae for warm F3/F4 singer's cluster without dulling F2 (0% = bit-exact v53).";
    SublingualCavity:"Sublingual cavity","%",0.,150.,0.,"Espy-Wilson (2000) / Zhou (2008) dynamic passive 3D sublingual cavity under the raised tongue blade (station 25, coupled automatically to TipY elevation) giving American /r,l,sh/ authentic low-F3 and sublingual zero richness (0% = bit-exact v53).";
    SinusMask:"Sphenoid & transvelar mask","%",0.,150.,0.,"Dang-Honda (1996) & Suzuki (1990) sphenoid + frontal sinuses (720 Hz & 1.15 kHz) plus AC-only passive soft-palate membrane coupling (zero DC airflow leak) linking the 3D oral tract to the 32-section MRI nasal passages and paranasal sinuses for authentic facial mask resonance (0% = bit-exact v53).";
    TorsoBounce:"Chest-shoulder bounce","%",0.,150.,0.,"Chu-Warnock (2002) & Halkosaari (2005) physical ~0.95 ms (33 cm path, <1.6 kHz skin/clothing-damped) acoustic reflection off the speaker's own sternum and shoulders during mouth radiation (0% = bit-exact v54).";
    LocalStretch:"Non-uniform 3D stretch","%",0.,150.,0.,"Anatomically localized 3D Piola axial metric: lip protrusion lengthens only the anterior lip horn (stations 25-31), larynx descent stretches only the pharynx (stations 0-13), hard palate stays rigid, and FemaleTract applies true Fant/Story pharynx-to-oral length allometry (0% = bit-exact v55).";
    EffortDynamics:"Fant R_d effort voice","%",0.,150.,0.,"Fant (1995) / Hanson (1997) aerodynamic R_d voice-quality trajectory: stressed high-pressure nuclei stay crisp while low-pressure unstressed syllables, onsets, and phrase endings naturally glide to softer closure T_a and lower F_mv breathiness (0% = bit-exact v55).";
    BuccalCavity:"Bilateral buccal cheeks","%",0.,150.,0.,"Dang-Honda (1996) & Birkholz (2014) passive bilateral buccal/cheek vestibule cavities flanking the molar/premolar oral corridor (station 24, ~2.5-2.9 kHz wet-mucosa antiresonance) absorbing hard-wall F3 metallic glare without dulling F2 or consonants (0% = bit-exact v56).";
    FemaleBreath:"Female posterior chink","%",0.,150.,0.,"Sodersten-Lindestad (1990) & Hanson (1997) small-larynx posterior cartilaginous glottal chink and F0-synchronous silky aspiration sheen (smoothly gated on FoldSize < 13.8 mm, zero effect on males) matching real human female HNR and H1 balance (0% = bit-exact v56).";
    MucosaThixotropy:"Thixotropic mucosa & PTP","%",0.,150.,0.,"Chan-Titze (1999) shear-thinning Reinke's-space viscoelasticity and Bhattacharya-Siegmund (2014) C1 Hertzian mucosal contact cushion: raises low-effort Phonation Threshold Pressure and kills light-contact high-frequency buzz on soft syllables while keeping loud vowels full and crisp (0% = bit-exact v57).";
    SubglottalCoupling:"Subglottal & torso-neck","%",0.,150.,0.,"Lulich (2010) / Chi-Sondhi (2007) open-glottis subglottal tracheal Sg2/Sg3 acoustic shunt at the 3D glottal inlet plus Chu-Warnock (2002) head-neck-torso continuous baffle relief restoring 300-600 Hz lower-F1 vocal warmth (0% = bit-exact v57).";
    TractAreaAllom:"Female 3D area allometry","%",0.,150.,0.,"Exact 3D Piola cross-sectional area, volume, lip-aperture, and epilarynx impedance allometry for smaller larynges (FoldSize < 13.8 mm, calibrated to Subject 2 vs Subject 1 MRI 41 vs 67 mL): raises female tract impedance Z_0 and transverse cutoff while preserving axial F1-F4 alignment (0% = bit-exact v58).";
    CavityAllom:"L^3 cavity & length allom","%",0.,150.,0.,"Dang-Honda (1997) & Fitch-Giedd (1999) true geometric similitude for smaller larynges (FoldSize < 13.8 mm): scales all 3D side-branch volumes (piriform, ventricle, valleculae, sublingual, buccal) by L^3 (~0.45x) and frequencies by 1/L (~1.33x), refines female vocal-tract length (-5.5% to ~150 mm), and opens modal ventricular folds (0% = bit-exact v59).";
    AnatRefine:"Continuous allom & retroflex","%",0.,150.,0.,"v61 anatomical refinement: (1) continuous L^3/L^-1 cavity similitude referenced to Subject 1 baritone (15.4 mm) so tenor/female piriforms never over-scoop; (2) Espy-Wilson retroflex TipX+TipY sublingual gating so /s,t,d,n,i/ stay clean while /r,sh/ keep low-F3; (3) allometric soft-palate membrane frequency (~290 Hz male -> ~385 Hz female) giving females full SinusMask warmth without H1 boom (0% = bit-exact v60).";
    NaturalVoice:"First-principles vocal realism","%",0.,150.,0.,"v63 first-principles physics: (1) zero-DC AC-only vena-contracta shimmer eliminating sub-F0 airflow rumble; (2) Chu-Warnock head+torso 235 Hz acoustic baffle removing the artificial 520 Hz floating-sphere F1 cut; (3) Khosla per-strip intraglottal vortex micro-turbulence on the 4 vocal-fold strips for organic ~30 dB low-band HNR without static high-band hiss (0% = bit-exact v62).";
}
pub const N: usize = SPECS.len();

#[derive(Clone, Debug)]
pub struct Controls([f64; N]);
impl Default for Controls {
    fn default() -> Self {
        Self(std::array::from_fn(|i| SPECS[i].default))
    }
}
impl std::ops::Index<Key> for Controls {
    type Output = f64;
    fn index(&self, k: Key) -> &f64 {
        &self.0[k as usize]
    }
}
impl Controls {
    pub fn set(&mut self, key: Key, x: f64) {
        self.set_index(key as usize, x);
    }
    pub fn set_index(&mut self, i: usize, x: f64) {
        if let Some(s) = SPECS.get(i)
            && x.is_finite()
        {
            let v = x.clamp(s.min, s.max);
            self.0[i] = if s.unit.is_empty() { v.round() } else { v };
        }
    }
    pub fn fraction(&self, k: Key) -> f64 {
        self[k] * 0.01
    }
    pub fn values(&self) -> &[f64; N] {
        &self.0
    }
    pub fn follow(&mut self, target: &Self, dt: f64) {
        use chimera::math::{exp, sqrt};
        let speed = target.fraction(Key::ArticSpeed).max(1.);
        let l_speed = sqrt(speed);
        let fast0 = 1. - exp(-dt / 0.018);
        let slow0 = 1. - exp(-dt / 0.036);
        let fast_a = 1. - exp(-(dt * speed) / 0.018);
        let slow_a = 1. - exp(-(dt * speed * speed) / 0.036);
        // Laryngeal voicing/VOT & turbulence gates scale gently with sqrt(ArticSpeed)
        // so voiced/voiceless stop & fricative contrasts stay crisp without fold instability.
        // v62: Strictly gate VoicingAgility off during abducted whisper (GlottalChink >= 35% or PCA >= 65%)
        // so whispered airflow stays smooth and unbroken.
        let wh_gate = chimera::math::smoothstep(0.30, 0.55, target.fraction(Key::GlottalChink))
            .max(chimera::math::smoothstep(0.60, 0.78, target.fraction(Key::PCA)));
        let ag = target.fraction(Key::VoicingAgility).clamp(0., 2.) * (1. - wh_gate);
        let fast_l = 1. - exp(-(dt * l_speed * (1. + 0.65 * ag)) / 0.018);
        let slow_l = 1. - exp(-(dt * speed * (1. + 1.25 * ag)) / 0.036);
        let lo_a = Key::TongueX as usize;
        let hi_a = Key::AlarLift as usize;
        let lo_m = Key::TractMode1 as usize;
        let hi_m = Key::TractMode6 as usize;
        let lo_v = Key::CT as usize;
        let hi_v = Key::PCA as usize;
        for (i, x) in self.0.iter_mut().enumerate() {
            let r = target.0[i];
            let artic = (lo_a..=hi_a).contains(&i) || (lo_m..=hi_m).contains(&i);
            let voicing_or_jet = (lo_v..=hi_v).contains(&i)
                || i == Key::Support as usize
                || i == Key::FoldGap as usize
                || i == Key::RearGap as usize
                || i == Key::JetGlottis as usize
                || i == Key::JetMouth as usize
                || i == Key::IncisorJet as usize
                || i == Key::GlottalChink as usize
                || i == Key::PlosiveBurst as usize;
            let (fast, slow) = if artic {
                (fast_a, slow_a)
            } else if voicing_or_jet && (speed > 1. || ag > 0.) {
                (fast_l, slow_l)
            } else {
                (fast0, slow0)
            };
            *x += if SPECS[i].unit.is_empty() {
                1.
            } else if r > *x {
                fast
            } else {
                slow
            } * (r - *x);
        }
    }
}
