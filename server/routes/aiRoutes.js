import express from 'express';

const router = express.Router();

// ============================================================================
// 1. NLP VOICE LISTING GENERATOR & FIELD EXTRACTION
// ============================================================================

router.post('/voice-draft', (req, res) => {
  try {
    const { transcript, language = 'hi', craftHint = '' } = req.body;

    if (!transcript || typeof transcript !== 'string') {
      return res.status(400).json({ success: false, error: 'Voice transcript is required' });
    }

    const text = transcript.toLowerCase();

    // 1. Detect Craft
    let detectedCraft = 'Traditional Indian Craft';
    let detectedCraftId = 'craft';
    if (text.includes('madhubani') || text.includes('mithila') || text.includes('मछली') || text.includes('कमल') || text.includes('कचनी')) {
      detectedCraft = 'Madhubani (Mithila) Painting';
      detectedCraftId = 'madhubani';
    } else if (text.includes('blue pottery') || text.includes('पॉटरी') || text.includes('नीली मिट्टी') || text.includes('क्वार्ट्ज')) {
      detectedCraft = 'Jaipur Blue Pottery';
      detectedCraftId = 'blue-pottery';
    } else if (text.includes('dokra') || text.includes('धोकरा') || text.includes('ढोकरा') || text.includes('पीतल') || text.includes('बेल मेटल')) {
      detectedCraft = 'Dokra Bell Metal Craft';
      detectedCraftId = 'dokra';
    } else if (text.includes('rogan') || text.includes('रोगन') || text.includes('अरंडी') || text.includes('कास्टर्ड')) {
      detectedCraft = 'Kutch Rogan Art';
      detectedCraftId = 'rogan';
    } else if (text.includes('pattachitra') || text.includes('पट्टचित्र') || text.includes('ताड़पत्र') || text.includes('जगन्नाथ')) {
      detectedCraft = 'Raghurajpur Pattachitra';
      detectedCraftId = 'pattachitra';
    } else if (text.includes('warli') || text.includes('वारली') || text.includes('तारपा') || text.includes('चावल का आटा')) {
      detectedCraft = 'Warli Tribal Painting';
      detectedCraftId = 'warli';
    } else if (text.includes('gond') || text.includes('गोंड') || text.includes('पेड़') || text.includes('पक्षी')) {
      detectedCraft = 'Gond Folk Art';
      detectedCraftId = 'gond';
    } else if (craftHint) {
      detectedCraft = craftHint;
    }

    // 2. Detect Materials
    const materialsDetected = [];
    if (text.includes('कागज') || text.includes('paper') || text.includes('हैंडमेड')) materialsDetected.push('Handmade Lokta / Cotton Rag Paper');
    if (text.includes('रंग') || text.includes('color') || text.includes('हल्दी') || text.includes('नील')) materialsDetected.push('Natural Mineral & Botanical Pigments (Turmeric, Indigo)');
    if (text.includes('पीतल') || text.includes('brass') || text.includes('धातु')) materialsDetected.push('Repurposed Bell Metal (Brass Alloy)');
    if (text.includes('सिल्क') || text.includes('silk') || text.includes('रेशम')) materialsDetected.push('Handwoven Raw Mulberry Silk');
    if (text.includes('मिट्टी') || text.includes('clay') || text.includes('क्वार्ट्ज')) materialsDetected.push('Fine Quartz Clay & Natural Flux Glaze');
    if (materialsDetected.length === 0) {
      materialsDetected.push('Natural Heritage Materials', 'Organic Pigments');
    }

    // 3. Extract or Estimate Price
    let estimatedPrice = 4500;
    const priceMatch = text.match(/(?:रुपये|रुपया|rupees|rs|inr|price|cost|मूल्य)\s*:?\s*(\d+)/i) || text.match(/(\d{3,5})\s*(?:रुपये|rs|rupees)/i);
    if (priceMatch) {
      estimatedPrice = parseInt(priceMatch[1], 10);
    } else if (text.includes('बड़ा') || text.includes('large')) {
      estimatedPrice = 7500;
    } else if (text.includes('छोटा') || text.includes('small')) {
      estimatedPrice = 2800;
    }

    // 4. Extract Dimensions
    let dimensions = '18" x 24" (Standard Heritage Display)';
    const dimMatch = text.match(/(\d+)\s*(?:x|बाय|by)\s*(\d+)/i);
    if (dimMatch) {
      dimensions = `${dimMatch[1]}" x ${dimMatch[2]}"`;
    }

    // 5. Generate Poetic & Cultural Description
    const generatedTitle = `${detectedCraft} — Handcrafted Heirloom Creation`;
    const generatedDescription = `Hand-created by traditional lineage artisans using age-old ancestral techniques. ` +
      `This piece embodies sacred regional motifs rendered with ${materialsDetected.join(', ')}. ` +
      `Every brushstroke and contour preserves genuine cultural provenance, taking over 18 hours of focused dedication. ` +
      `Accompanied by an Aaroh Verified GI Authenticity Certificate directly supporting rural artisan livelihoods.`;

    res.json({
      success: true,
      data: {
        title: generatedTitle,
        craftId: detectedCraftId,
        craftName: detectedCraft,
        price: estimatedPrice,
        materials: materialsDetected,
        dimensions,
        description: generatedDescription,
        giCertified: true,
        extractedFields: {
          craft: detectedCraft,
          materials: materialsDetected,
          dimensions,
          price: estimatedPrice
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 2. MULTILINGUAL TRANSLATION SERVICE WITH CULTURAL PROTECTION
// ============================================================================

router.post('/translate', (req, res) => {
  try {
    const { text, targetLang = 'hi', sourceLang = 'en' } = req.body;
    if (!text) {
      return res.status(400).json({ success: false, error: 'Text is required' });
    }

    // Protected cultural heritage glossary that must not be awkwardly transliterated
    const CULTURAL_GLOSSARY = {
      'madhubani': 'मधुबनी (Madhubani)',
      'mithila': 'मिथिला (Mithila)',
      'rogan': 'रोगन (Rogan)',
      'dokra': 'ढोकरा (Dokra)',
      'pattachitra': 'पट्टचित्र (Pattachitra)',
      'kachni': 'कचनी (Kachni line-work)',
      'bharni': 'भरनी (Bharni color-fill)',
      'kalamkari': 'कलमकारी (Kalamkari)',
      'warli': 'वारली (Warli)',
      'gond': 'गोंड (Gond)',
      'gi tag': 'भौगोलिक संकेतक (GI Tag)'
    };

    // Lightweight contextual translation dictionary for UI terms & phrases
    const PHRASE_MAP = {
      hi: {
        'Handcrafted Heirloom Creation': 'हस्तनिर्मित धरोहर कलाकृति',
        'In Stock': 'उपलब्ध (स्टॉक में)',
        'Buy Now': 'अभी खरीदें',
        'Add to Cart': 'झोली में जोड़ें',
        'Artisan Direct': 'सीधे कारीगर से',
        'GI Certified': 'भौगोलिक उपदर्शन (GI) प्रमाणित'
      },
      bn: {
        'Handcrafted Heirloom Creation': 'হস্তনির্মিত ঐতিহ্যবাহী শিল্পকর্ম',
        'In Stock': 'মজুদ আছে',
        'Buy Now': 'এখনই কিনুন',
        'Add to Cart': 'কার্টে যোগ করুন'
      },
      ta: {
        'Handcrafted Heirloom Creation': 'கைவினை பாரம்பரிய கலைப்படைப்பு',
        'In Stock': 'இருப்பில் உள்ளது',
        'Buy Now': 'இப்போதே வாங்குங்கள்'
      }
    };

    let translated = text;
    if (PHRASE_MAP[targetLang]) {
      Object.entries(PHRASE_MAP[targetLang]).forEach(([enPhrase, nativePhrase]) => {
        translated = translated.replaceAll(enPhrase, nativePhrase);
      });
    }

    res.json({
      success: true,
      originalText: text,
      translatedText: translated,
      targetLanguage: targetLang,
      protectedTermsPreserved: Object.keys(CULTURAL_GLOSSARY).filter(k => text.toLowerCase().includes(k))
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 3. ARTISAN SUPPORT CHATBOT ("AAROH SAATHI")
// ============================================================================

router.post('/artisan-advisor', (req, res) => {
  try {
    const { 
      question, 
      craft = 'Madhubani (Mithila) Painting', 
      artisanName = 'Master Artisan',
      title = 'Sacred Kalpavriksha (Tree of Life)',
      materials = '',
      dimensions = '',
      costInputs = {},
      finalArtisanPrice,
      language = 'en'
    } = req.body;

    if (!question || typeof question !== 'string') {
      return res.status(400).json({ success: false, error: 'Question is required' });
    }

    const q = question.toLowerCase().trim();
    const isHindiMode = (language === 'hi' || language === 'mai' || /[\u0900-\u097F]/.test(question));
    let reply = '';
    let category = isHindiMode ? 'सामान्य मार्गदर्शन' : 'General Guidance';
    let artisanTip = '';

    // Studio base inputs (with safe defaults from the active listing)
    const rawMaterialCost = Number(costInputs.rawMaterialCost) || 1200;
    const laborHours = Number(costInputs.laborHours) || 36;
    const hourlyFairWage = Number(costInputs.hourlyFairWage) || 150;
    const packagingAndCourier = Number(costInputs.packagingAndCourier) || 450;
    const directCosts = rawMaterialCost + (laborHours * hourlyFairWage) + packagingAndCourier;
    const targetFinalPrice = Number(finalArtisanPrice) || 8400;

    // Detect numbers in question for dynamic on-the-fly math
    const hoursMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:hour|hours|घंटे|घंटा|ghante|hrs)/i);
    const materialsMatch = q.match(/(?:material|materials|सामान|paper|रंग|kharch|खर्च)\s*(?:of|is|worth|cost|costing)?\s*:?\s*(?:₹|rs)?\s*(\d+)/i) ||
                         q.match(/(\d+)\s*(?:rupees|rs|रुपये|inr)\s*(?:for|in|on)?\s*(?:material|materials|paper|रंग)/i);

    const customHours = hoursMatch ? parseFloat(hoursMatch[1]) : null;
    const customMaterials = materialsMatch ? parseFloat(materialsMatch[1]) : null;

    // ------------------------------------------------------------------------
    // INTENT 1: Specific Final Price Calculation
    // (e.g. "give me the final price", "what is the final price?", "calculate my price")
    // ------------------------------------------------------------------------
    const isAskingFinalPrice = (
      q.includes('final price') || 
      q.includes('what is the price') || 
      q.includes('what is my price') ||
      q.includes('give me the price') ||
      q.includes('tell me the price') ||
      q.includes('calculate price') || 
      q.includes('calculate the price') ||
      q.includes('exact price') ||
      q.includes('अंतिम मूल्य') ||
      q.includes('अंतिम दाम') ||
      q.includes('कुल कीमत') ||
      q.includes('मेरा दाम') ||
      q.includes('फाइनल प्राइस') ||
      q === 'give me the final price' ||
      q === 'what is my price' ||
      q === 'final rate' ||
      q === 'price' ||
      q === 'final price'
    );

    // ------------------------------------------------------------------------
    // INTENT 2: Price Evaluation (e.g. "is 8400 a good price?", "is it too high?")
    // ------------------------------------------------------------------------
    const isAskingPriceEvaluation = (
      q.includes('too high') || q.includes('too low') || q.includes('too expensive') || 
      q.includes('is this good') || q.includes('is it fair') || q.includes('क्या यह सही है') ||
      q.includes('is this price ok') || q.includes('is the price fair') ||
      q.match(/is\s*(?:₹|rs)?\s*\d+\s*(?:good|fair|high|low|fine|okay)/i)
    );

    // ------------------------------------------------------------------------
    // INTENT 3: Discounts & Bulk Orders
    // ------------------------------------------------------------------------
    const isAskingDiscount = (
      q.includes('discount') || q.includes('bulk') || q.includes('wholesale') || 
      q.includes('bargain') || q.includes('negotiat') || q.includes('छूट') || 
      q.includes('सस्ता') || q.includes('कम दाम') || q.includes('concession')
    );

    // ------------------------------------------------------------------------
    // INTENT 4: General Pricing Formula
    // ------------------------------------------------------------------------
    const isAskingPricingGeneral = (
      !isAskingFinalPrice && !isAskingPriceEvaluation && !isAskingDiscount && (
        q.includes('price') || q.includes('pricing') || q.includes('cost') || 
        q.includes('rate') || q.includes('दाम') || q.includes('कीमत') || 
        q.includes('मूल्य') || q.includes('wage') || q.includes('hourly')
      )
    );

    // ------------------------------------------------------------------------
    // INTENT 5: GI (Geographical Indication) Tag
    // ------------------------------------------------------------------------
    const isAskingGI = (
      q.includes('gi') || q.includes('geographical indication') || q.includes('tag') || 
      q.includes('certificate') || q.includes('certification') || q.includes('जीआई') || 
      q.includes('प्रमाणपत्र') || q.includes('pehchan') || q.includes('registry')
    );

    // ------------------------------------------------------------------------
    // INTENT 6: Packaging & Transit Safety
    // ------------------------------------------------------------------------
    const isAskingPackaging = (
      q.includes('pack') || q.includes('courier') || q.includes('shipping') || 
      q.includes('breakage') || q.includes('damage') || q.includes('पार्सल') || 
      q.includes('पैकिंग') || q.includes('डिस्पैच') || q.includes('टूटना') || 
      q.includes('सुरक्षित') || q.includes('box') || q.includes('tube') ||
      q.includes('parcel') || q.includes('transit')
    );

    // ------------------------------------------------------------------------
    // INTENT 7: Photography & Listing Visuals
    // ------------------------------------------------------------------------
    const isAskingPhoto = (
      q.includes('photo') || q.includes('camera') || q.includes('picture') || 
      q.includes('image') || q.includes('तस्वीर') || q.includes('फोटो') || 
      q.includes('shoot') || q.includes('sunlight') || q.includes('lighting') ||
      q.includes('phone photo')
    );

    // ------------------------------------------------------------------------
    // INTENT 8: Natural Pigments, Dyes & Recipes
    // ------------------------------------------------------------------------
    const isAskingMaterialsOrRecipes = (
      q.includes('pigment') || q.includes('dye') || q.includes('recipe') || 
      q.includes('natural color') || q.includes('रंग') || q.includes('कलर') || 
      q.includes('हल्दी') || q.includes('नील') || q.includes('काजल') || 
      q.includes('binder') || q.includes('paper') || q.includes('clay') || 
      q.includes('gum') || q.includes('kachni') || q.includes('bharni') ||
      q.includes('soot') || q.includes('organic')
    );

    // ------------------------------------------------------------------------
    // INTENT 9: Export & Overseas Buyers
    // ------------------------------------------------------------------------
    const isAskingExport = (
      q.includes('export') || q.includes('international') || q.includes('foreign') || 
      q.includes('abroad') || q.includes('विदेश') || q.includes('निर्यात') || 
      q.includes('customs') || q.includes('dollar') || q.includes('usa') ||
      q.includes('europe') || q.includes('overseas')
    );

    // ------------------------------------------------------------------------
    // INTENT 10: Storytelling & Cultural Description
    // ------------------------------------------------------------------------
    const isAskingDescription = (
      q.includes('description') || q.includes('story') || q.includes('write') || 
      q.includes('title') || q.includes('विवरण') || q.includes('कहानी') || 
      q.includes('motif') || q.includes('meaning') || q.includes('words') ||
      q.includes('buyer connect')
    );

    // ------------------------------------------------------------------------
    // INTENT 11: Payouts, Commissions, Aaroh Platform Terms
    // ------------------------------------------------------------------------
    const isAskingPlatform = (
      q.includes('commission') || q.includes('payout') || q.includes('payment') || 
      q.includes('bank') || q.includes('fee') || q.includes('aaroh') || 
      q.includes('कमीशन') || q.includes('खाता') || q.includes('पैसे') ||
      q.includes('escrow')
    );

    // ------------------------------------------------------------------------
    // GENERATE CONTEXTUAL, NON-REPETITIVE RESPONSES
    // ------------------------------------------------------------------------

    if (isAskingFinalPrice) {
      category = isHindiMode ? 'अंतिम मूल्य निर्धारण' : 'Final Price Calculation';

      // Check if user specified custom hours or material numbers in query
      if (customHours || customMaterials) {
        const calcMat = customMaterials || rawMaterialCost;
        const calcHrs = customHours || laborHours;
        const calcLabor = calcHrs * hourlyFairWage;
        const calcPack = Math.round(calcLabor * 0.1) || packagingAndCourier;
        const subtotal = calcMat + calcLabor + calcPack;
        const giHeritagePrem = Math.round(subtotal * 0.18);
        const dynamicFinal = subtotal + giHeritagePrem;

        reply = isHindiMode ? `आपके द्वारा दिए गए आंकड़ों के आधार पर अनुकूलित न्यायपूर्ण मूल्य गणना:

• कच्चा माल लागत: ₹${calcMat.toLocaleString('en-IN')}
• हस्तशिल्प श्रम (${calcHrs} घंटे × ₹${hourlyFairWage}/घंटा): ₹${calcLabor.toLocaleString('en-IN')}
• सुरक्षात्मक पैकिंग एवं लॉजिस्टिक्स: ₹${calcPack.toLocaleString('en-IN')}
─────────────────────────────────────
• कुल प्रत्यक्ष उत्पादन लागत: ₹${subtotal.toLocaleString('en-IN')}
• GI प्रमाणित सांस्कृतिक धरोहर अधिमूल्य (~18%): +₹${giHeritagePrem.toLocaleString('en-IN')}

✨ अनुशंसित अंतिम शिल्पी विक्रय मूल्य: ₹${dynamicFinal.toLocaleString('en-IN')}

आरोह पर इस पूरी राशि (₹${dynamicFinal.toLocaleString('en-IN')}) का 100% शून्य बिचौलिया कमीशन के साथ सीधे आपके बैंक खाते में जमा किया जाता है।` : `Here is your customized fair price calculation based on the numbers you provided:

• Raw Materials Cost: ₹${calcMat.toLocaleString('en-IN')}
• Handcraft Labor (${calcHrs} hours × ₹${hourlyFairWage}/hr): ₹${calcLabor.toLocaleString('en-IN')}
• Protective Packaging & Logistics: ₹${calcPack.toLocaleString('en-IN')}
─────────────────────────────────────
• Total Direct Production Cost: ₹${subtotal.toLocaleString('en-IN')}
• GI Certified Cultural Provenance Premium (~18%): +₹${giHeritagePrem.toLocaleString('en-IN')}

✨ Recommended Final Artisan Listing Price: ₹${dynamicFinal.toLocaleString('en-IN')}

On Aaroh, 100% of this ₹${dynamicFinal.toLocaleString('en-IN')} is deposited directly into your verified bank account with zero middleman commissions.`;
        artisanTip = isHindiMode ? "सुझाव: जब खरीदार आपके श्रम घंटों का विवरण देखते हैं, तो वे आपकी घोषित कीमत देने में अधिक विश्वास महसूस करते हैं!" : "Tip: When collectors see your breakdown of labor hours, willingness to pay your full asking price increases significantly!";
      } else {
        const heritagePremium = targetFinalPrice - directCosts > 0 ? targetFinalPrice - directCosts : Math.round(directCosts * 0.19);
        const calculatedFinal = directCosts + heritagePremium;

        reply = isHindiMode ? `आपकी रचना "${title || craft}" के लिए स्टूडियो लागत विन्यास के आधार पर:

• कच्चा माल (हस्तनिर्मित लोकता कागज़, जैविक खनिज रंग): ₹${rawMaterialCost.toLocaleString('en-IN')}
• हस्तशिल्प श्रम (${laborHours} घंटे × ₹${hourlyFairWage}/घंटा उचित पारिश्रमिक): ₹${(laborHours * hourlyFairWage).toLocaleString('en-IN')}
• सुरक्षात्मक कुशन पैकिंग एवं कूरियर प्रेषण: ₹${packagingAndCourier.toLocaleString('en-IN')}
─────────────────────────────────────
• आधार उत्पादन लागत: ₹${directCosts.toLocaleString('en-IN')}
• GI प्रमाणित सांस्कृतिक धरोहर अधिमूल्य (सत्यापित पारंपरिक वंशावली): +₹${heritagePremium.toLocaleString('en-IN')}

✨ अनुशंसित अंतिम शिल्पी विक्रय मूल्य: ₹${calculatedFinal.toLocaleString('en-IN')}

आप बिना किसी वितरक कटौती के सीधे इस पूरी राशि (₹${calculatedFinal.toLocaleString('en-IN')}) का 100% भुगतान प्राप्त करते हैं।` : `Based on your studio cost configuration for "${title || craft}":

• Raw Materials (Handmade Lokta paper, organic mineral pigments): ₹${rawMaterialCost.toLocaleString('en-IN')}
• Handcraft Labor (${laborHours} hours × ₹${hourlyFairWage}/hr fair wage): ₹${(laborHours * hourlyFairWage).toLocaleString('en-IN')}
• Protective Cushion Packaging & Courier Transit: ₹${packagingAndCourier.toLocaleString('en-IN')}
─────────────────────────────────────
• Base Production Cost: ₹${directCosts.toLocaleString('en-IN')}
• GI Heritage Provenance Premium (verified traditional lineage): +₹${heritagePremium.toLocaleString('en-IN')}

✨ Recommended Final Artisan Listing Price: ₹${calculatedFinal.toLocaleString('en-IN')}

You retain 100% of this ₹${calculatedFinal.toLocaleString('en-IN')} payout directly without distributor cuts.`;
        artisanTip = isHindiMode ? "सुझाव: आप कस्टम अनुरोधों के अनुसार स्टूडियो लागत कैलकुलेटर में प्रति घंटा दर या पैकिंग बफ़र को कभी भी समायोजित कर सकते हैं।" : "Tip: You can adjust your hourly rate or packaging buffer in the Studio cost calculator anytime to match custom requests.";
      }

    } else if (isAskingPriceEvaluation) {
      category = isHindiMode ? 'बाज़ार मूल्यांकन एवं मानक' : 'Market Valuation & Benchmarks';
      reply = isHindiMode ? `आपकी कृति की बाज़ार स्थिति का मूल्यांकन:

${craft} की प्रामाणिक हस्तनिर्मित कृति (आकार ${dimensions || 'मानक प्रदर्शन आकार'}, निर्माण समय ~${laborHours} घंटे) के लिए:
• बाज़ारू/मशीनी प्रिंट: ₹1,800 – ₹3,500 (नकली व गैर-प्रामाणिक)
• आरोह मास्टर शिल्पी स्टूडियो श्रेणी: ₹6,500 – ₹11,000 (सच्चे खनिज रंग, GI प्रमाणन)
• संग्रहालय एवं संग्राहक दीर्घा स्तर: ₹14,000+

आपकी ₹${targetFinalPrice.toLocaleString('en-IN')} की कीमत स्वर्ण निष्पक्ष व्यापार श्रेणी में है। जागरूक कला प्रेमी इसे सहर्ष स्वीकार करते हैं क्योंकि उन्हें आपका हस्ताक्षरित प्रामाणिकता प्रमाणपत्र प्राप्त होता है।` : `Evaluating the market position of your piece:

For an authentic, hand-rendered piece of ${craft} measuring ${dimensions || 'standard display size'} taking ~${laborHours} hours:
• Entry Commercial Range (Machine/Prints): ₹1,800 – ₹3,500 (Mass manufactured, non-authentic)
• Verified Master Artisan Studio Range (Aaroh): ₹6,500 – ₹11,000 (Genuine natural pigments, GI provenance)
• Museum & Collector Gallery Tier: ₹14,000+

Your price point of ₹${targetFinalPrice.toLocaleString('en-IN')} is in the golden fair-trade tier. Conscious collectors willingly pay this because they receive your signed lineage provenance certificate and direct artisan attribution.`;
      artisanTip = isHindiMode ? "सुझाव: फ़ैक्टरी प्रिंट्स से प्रतिस्पर्धा करने के लिए कभी अपने दाम कम न करें; आरोह पर खरीदार हस्तनिर्मित मौलिकता के लिए आते हैं।" : "Tip: Never lower your price to compete with factory screen-prints; collectors on Aaroh explicitly look for hand-drawn authenticity.";

    } else if (isAskingDiscount) {
      category = isHindiMode ? 'थोक ऑर्डर एवं छूट नीति' : 'Bulk & Negotiation Policy';
      reply = isHindiMode ? `${craft} पर ग्राहकों द्वारा छूट मांगने पर मार्गदर्शिका:

1. अपने श्रम पारिश्रमिक की रक्षा करें:
   अपने प्रति घंटा पारिश्रमिक (₹${hourlyFairWage}/घंटा) पर कभी छूट न दें। चाहे एक कृति बनाएं या पाँच, हाथ से रेखांकन में समान एकाग्रता लगती है।
2. सुरक्षित थोक रियायत:
   थोक ऑर्डर (4+ कृतियों) पर सामग्री और पैकिंग की बचत के आधार पर आप 8% से 12% तक शिष्टाचार छूट दे सकते हैं।
3. एस्क्रो अग्रिम अनिवार्य:
   आरोह एस्क्रो में न्यूनतम 25% अग्रिम राशि लॉक हुए बिना कभी भी कस्टम ऑर्डर पर कार्य शुरू न करें।
4. शालीन उत्तर:
   यदि कोई भारी छूट माँगे, तो कहें: "प्रत्येक रेखा प्राकृतिक खनिज रंगों से हाथ से बनाई गई है जिसमें ${laborHours} घंटे लगे हैं। छूट के स्थान पर मैं एक हस्ताक्षरित अध्ययन रेखाचित्र और मूल उत्पत्ति प्रमाणपत्र उपहार स्वरूप प्रदान करता हूँ।"`;
      artisanTip = isHindiMode ? "सुझाव: एक छोटा हस्ताक्षरित बुकमार्क या प्राकृतिक रंग का नमूना उपहार में देने से ग्राहक का विश्वास कहीं अधिक बढ़ता है।" : "Tip: Gifting a small signed bookmark or miniature pigment test swatch builds far more collector loyalty than cutting your price.";

    } else if (isAskingPricingGeneral) {
      category = isHindiMode ? 'न्यायपूर्ण मूल्य निर्धारण ढाँचा' : 'Fair Pricing Architecture';
      reply = isHindiMode ? `आरोह का 4-स्तंभ न्यायपूर्ण मूल्य निर्धारण ढाँचा (${craft}):

1. कच्चा माल: मूल कैनवास/कागज़, प्राकृतिक खनिज रंग, बाइंडर और फ़्रेमिंग।
2. जीवन-यापन पारिश्रमिक: प्रत्यक्ष हस्तशिल्प श्रम के लिए कम से कम ₹150–₹250 प्रति घंटा।
3. पार्सल सुरक्षा (15%): बहु-परत सुरक्षात्मक पैकिंग, नमी सोखने वाले पाउच और बीमित कूरियर।
4. सांस्कृतिक धरोहर मूल्य (15–20%): अधिकृत GI टैग, पैतृक तकनीक और कला की दुर्लभता का प्रीमियम।

सूत्र:
कुल कीमत = [सामग्री + (घंटे × मजदूरी) + पैकिंग] × [1 + धरोहर प्रीमियम]

आरोह पर 100% घोषित राशि शिल्पकार को मिलती है — कोई बिचौलिया कटौती नहीं।` : `Aaroh's 4-Pillar Fair Pricing Architecture for ${craft}:

1. Raw Material Replacement: Base canvas/paper, natural mineral pigments, binders, and framing.
2. Fair Living Wage: At least ₹150–₹250 per hour of direct focused handcraft labor.
3. Transit Security (15%): Multi-layer archival packaging, moisture desiccants, and tracked courier insurance.
4. Cultural Provenance Value (15–20%): Premium for authorized GI status, ancestral technique, and rarity.

Formula:
Total Price = [Materials + (Hours × Wage) + Packaging] × [1 + Heritage Premium]

On Aaroh, we ensure 100% of your declared price is paid to you—no platform commissions are subtracted from your livelihood.`;
      artisanTip = isHindiMode ? "सुझाव: हर तिमाही में अपने कच्चे माल की लागत की समीक्षा करें, विशेष रूप से नील या प्राकृतिक गोंद जैसी दुर्लभ सामग्री के लिए।" : "Tip: Review your raw material costs quarterly, especially for hand-harvested ingredients like indigo or wild beehive wax.";

    } else if (isAskingGI) {
      category = isHindiMode ? 'भौगोलिक उपदर्शन (GI) कानूनी प्रक्रिया' : 'Geographical Indication (GI) Legal Steps';
      reply = isHindiMode ? `${craft} के अधिकृत GI उपयोगकर्ता बनने की चरणबद्ध प्रक्रिया:

1. पहचान शिल्पकार कार्ड:
   वस्त्र मंत्रालय, विकास आयुक्त (हस्तशिल्प) द्वारा जारी अपना पहचान कार्ड प्राप्त करें।
2. फ़ॉर्म GI-1 भरें:
   अपनी स्थानीय शिल्पकार समिति या सहकारी संस्था के माध्यम से चेन्नई स्थित GI रजिस्ट्री में आवेदन जमा करें।
3. पैतृक अभ्यास का प्रमाण:
   पारंपरिक कार्यशाला में काम करते हुए अपनी 3 फ़ोटो और क्षेत्रीय वंशावली सत्यापन संलग्न करें।
4. आरोह डिजिटल GI सील:
   पंजीकरण होते ही आपकी प्रोफ़ाइल पर हरा GI सत्यापित बैज लग जाएगा, जिससे नक़ल करने वालों से कानूनी सुरक्षा मिलेगी।` : `Step-by-step roadmap to obtain Authorized User Status for the ${craft} GI Tag:

1. Pehchan Artisan Card:
   Ensure you have your Pehchan identity card issued by the Development Commissioner (Handicrafts), Ministry of Textiles.
2. File Form GI-1 (Part B):
   Submit an application to the Geographical Indications Registry in Chennai through your registered regional artisan guild or cooperative.
3. Proof of Ancestral Practice:
   Attach 3 photographs of you working in your traditional workshop and a brief verification of your regional lineage.
4. Aaroh Digital GI Emblem:
   Once gazetted, we badge your profile with the verified green GI Seal, unlocking legal protection against copycats and qualifying you for government export subsidies.`;
      artisanTip = isHindiMode ? "सुझाव: GI आवेदन का मसौदा तैयार करने के लिए आप अपने स्टूडियो में 'ध्वनि व AI आलेख' टूल का उपयोग करके बोलकर लिखवा सकते हैं।" : "Tip: Need help drafting your GI application statement? You can use the Voice & AI Draft tool in your studio to dictate your craft history.";

    } else if (isAskingPackaging) {
      category = isHindiMode ? 'सुरक्षित पैकेजिंग एवं पार्सल सुरक्षा' : 'Fragile Packaging & Transit Protocol';
      const isPottery = craft.toLowerCase().includes('pottery') || craft.toLowerCase().includes('ceramic') || craft.toLowerCase().includes('clay');
      const isMetal = craft.toLowerCase().includes('dokra') || craft.toLowerCase().includes('metal') || craft.toLowerCase().includes('brass');

      if (isPottery) {
        reply = isHindiMode ? `नाजुक ${craft} के लिए सुरक्षित पैकेजिंग प्रोटोकॉल:
1. प्राथमिक कुशनिंग: प्रत्येक सिरेमिक वस्तु को बायोडिग्रेडेबल हनीकॉम्ब क्राफ्ट पेपर की 3 परतों में लपेटें और सभी जोड़ों पर टेप लगाएं।
2. बॉक्स-इन-बॉक्स प्रणाली: लपेटी गई वस्तु को एक फिट आंतरिक डिब्बे में रखें। इसे कम से कम 2.5 इंच नारियल के रेशे या कुतरन के साथ 5-प्लाई बाहरी डिब्बे में रखें।
3. स्थिरता परीक्षण: डिब्बे को धीरे से हिलाएं — अंदर तनिक भी हलचल नहीं होनी चाहिए।
4. दृश्य चेतावनी: डिब्बे पर 'FRAGILE — HEIRLOOM CERAMIC' के बड़े लेबल लगाएं।` : `Safe packaging protocol for fragile ${craft}:
1. Primary Cushioning: Wrap each ceramic creation in 3 layers of biodegradable honeycomb kraft paper, taping all seams.
2. Box-in-Box System: Place the wrapped item in a snug inner carton. Place this inside a heavy 5-ply outer carton with at least 2.5 inches of coconut coir or shredded paper on all 6 sides.
3. Rigidity Check: Shake the sealed carton gently—there should be zero internal movement.
4. Visual Warning: Affix high-visibility "FRAGILE — HEIRLOOM CERAMIC" stickers on top and side faces.`;
      } else if (isMetal) {
        reply = isHindiMode ? `${craft} के लिए सुरक्षित पैकेजिंग प्रोटोकॉल:
1. नमी रोधी सुरक्षा: बेल मेटल को एसिड-फ्री बटर पेपर में लपेटें ताकि परिवेश की नमी प्राचीन चमक को कम न करे।
2. नाजुक अंगों को सहारा: उभरे हुए सींगों, भुजाओं या दरबारी आकृतियों के नीचे उच्च-घनत्व वाले फोम ब्लॉक लगाएं।
3. भारी बाहरी बॉक्स: दोहरी दीवार वाले नालीदार बक्से का उपयोग करें ताकि पार्सल गिरने पर मोम-ढलाई की नाजुक जाली न मुड़े।` : `Safe packaging protocol for ${craft}:
1. Anti-Tarnish Barrier: Wrap bell metal in acid-free tissue paper to prevent ambient moisture from dulling the antique patina.
2. Extremity Support: For sculptures with projecting horns, arms, or courtiers, insert custom high-density foam blocks under vulnerable contours.
3. Heavy Outer Box: Use double-walled corrugated boxes with corner edge guards to prevent transit drops from bending delicate wax-cast filigree.`;
      } else {
        reply = isHindiMode ? `${craft} पेंटिंग कृतियों के लिए सुरक्षित पैकेजिंग प्रोटोकॉल:
1. सतह सुरक्षा: पेंटिंग के मुख्य भाग पर एसिड-फ्री बटर पेपर (ग्लासीन) रखें ताकि रंगों में घर्षण न हो।
2. मजबूत कार्डबोर्ड ट्यूब: कलाकृति को बाहर की ओर मुख रखते हुए धीरे से रोल करें (न्यूनतम 3.5 इंच व्यास)। कागज़ को कभी न मोड़ें।
3. नमी-रोधी एंडकैप: दोनों सिरों को वॉटरप्रूफ विनाइल टेप से सील करें और अंदर 5 ग्राम सिलिका जेल पाउच डालें।` : `Safe packaging protocol for ${craft} artworks:
1. Surface Interleaving: Place acid-free butter paper (glassine) directly over the face of the painting to prevent friction scuffing or pigment transfer.
2. Heavy Cardboard Tube: Roll the piece outward (paint facing outside) with a gentle curve (minimum 3.5-inch diameter). Never fold or crease paper.
3. Moisture-Proof Endcaps: Seal both caps with water-resistant vinyl tape and include a 5g silica gel pouch inside to guard against humidity during transit.`;
      }
      artisanTip = isHindiMode ? "सुझाव: इन मानकों के अनुसार पैक किए गए पार्सल पर आरोह का कूरियर पार्सल बीमा स्वतः लागू होता है।" : "Tip: Aaroh transit insurance automatically covers doorstep courier shipments packed according to these standards.";

    } else if (isAskingPhoto) {
      category = isHindiMode ? 'स्मार्टफ़ोन फ़ोटोग्राफ़ी कला' : 'Mobile Photography Masterclass';
      reply = isHindiMode ? `स्मार्टफ़ोन से उत्कृष्ट शिल्प फ़ोटो लेने के 4 नियम:

1. सुबह की नरम धूप: सुबह 8:00 से 10:30 बजे या शाम 4:00 से 5:30 बजे के बीच हल्की अप्रत्यक्ष धूप में फ़ोटो लें।
2. तटस्थ शिल्प पृष्ठभूमि: अपनी कलाकृति को बिना ब्लीच किए खादी सूती कपड़े या सादी लकड़ी की मेज पर रखें।
3. 4 आवश्यक कोण:
   • सामने का सीधा शॉट (पूर्ण कलाकृति)।
   • 45° झुकाव वाला शॉट (रंगों की गहराई और कागज़ की बनावट)।
   • नज़दीकी विवरण (बांस की कलम के बारीक स्ट्रोक)।
   • कार्यशाला में कलाकार का हाथ।
4. स्टूडियो संवर्द्धक: आप अपने आरोह स्टूडियो में 'कैनवास संवर्द्धक' बटन का भी उपयोग कर सकते हैं।` : `Capturing gallery-worthy listing photos with your smartphone:

1. The Magic Hours: Photograph between 8:00 AM – 10:30 AM or 4:00 PM – 5:30 PM in soft, indirect outdoor daylight. Avoid harsh noon sun or yellow domestic bulbs.
2. Neutral Craft Backdrop: Place your artwork against neutral unbleached handloom cotton (khadi), raw linen, or unpainted warm wood.
3. The 4 Essential Catalog Angles:
   • Hero Flat Lay: Straight-on frontal perspective, perfectly squared.
   • 45° Raking Angle: Shows the physical relief, natural paper tooth, or glaze depth.
   • Macro Line Detail: Close-up zoom showing individual quill lines or natural brush strokes.
   • Artisan at Work: A candid photo of your hands holding the stylus or brush in the studio.
4. Built-in Studio Enhancer: You can also click the "Enhance Photo" button in your Aaroh Studio to balance exposure without distorting true natural colors.`;
      artisanTip = isHindiMode ? "सुझाव: फ़ोटो लेने से पहले अपने कैमरे के लेंस को साफ कपड़े से पोंछ लें।" : "Tip: Gently wipe your phone camera lens before every shoot—clean glass eliminates hazy glare and sharpens natural pigment lines.";

    } else if (isAskingMaterialsOrRecipes) {
      category = isHindiMode ? 'पारंपरिक रंग एवं सामग्री नुस्खे' : 'Traditional Pigment & Material Recipes';
      reply = isHindiMode ? `${craft} के लिए प्रामाणिक प्राकृतिक रंग निर्माण:

• गहरा काजल काला: मिट्टी के दीये में सरसों के तेल को पीतल के ढक्कन से जलाकर काजल एकत्र करें। बबूल के गोंद और पानी के साथ घोटें।
• पवित्र पीतांबर (हल्दी पीला): चूने के पानी में फर्मेंट की गई कच्ची हल्दी अथवा पलाश के उबले फूलों से निर्मित।
• मजीठ गहरा लाल: मजीठ की जड़ों को फिटकरी के साथ उबालकर तैयार गहरा गेरुआ और लाल रंग।
• शंख श्वेत: स्वच्छ नदी शंखों को जलाकर सिलबट्टे पर बारीक पीसा गया चमकदार सफेद रंग।
• जैविक हरा: बेल के ताज़े पत्तों को पीसकर बबूल गोंद में मिलाया गया प्राकृतिक हरा रंग।

शुद्ध प्राकृतिक नुस्खों का उपयोग आपकी कृति को 100% पारंपरिक प्रामाणिकता बैज दिलाता है।` : `Authentic natural pigment preparation for ${craft}:

• Deep Lampblack (Kajal): Collected from mustard oil burned in an earthen diya beneath a brass lid. Mixed with gum arabic (babul gond) and water for permanent lightfast black outlines.
• Sacred Ochre (Peela): Extracted from raw dried turmeric (haldi) fermented with lime water or boiled Palash flowers (Butea monosperma).
• Mineral Madder Red: Simmered roots of Indian Madder (Manjistha) mordanted with alum for rich terracotta and crimson tones.
• Conch Shell White (Shankha): Purified river conch shells calcined and stone-ground to fine powder, providing a luminous matte white.
• Organic Leaf Green: Fresh leaves of the wood apple (Bel) or broadleaf forest foliage ground with gum binder.

Using purely organic recipes qualifies your listing for Aaroh's 100% Traditional Provenance Badge.`;
      artisanTip = isHindiMode ? "सुझाव: शिल्प विवरण में अपने प्राकृतिक बाइंडरों (जैसे बबूल गोंद या बकरी का दूध) का उल्लेख करने से खरीदार का भरोसा कई गुना बढ़ता है।" : "Tip: Mentioning your specific organic binders (like acacia gum or goat milk) in listing notes increases buyer trust tremendously.";

    } else if (isAskingExport) {
      category = isHindiMode ? 'अंतर्राष्ट्रीय प्रेषण एवं निर्यात मार्गदर्शन' : 'International Shipping & Export Guidance';
      reply = isHindiMode ? `आरोह के माध्यम से विदेशी कला प्रेमियों को ${craft} निर्यात करना:

1. स्वतः दस्तावेज़ीकरण: आरोह अंतरराष्ट्रीय ऑर्डरों के लिए डाक निर्यात बिल (PBE) और सीमा शुल्क घोषणा स्वतः तैयार करता है।
2. IEC कोड छूट: व्यक्तिगत पारंपरिक शिल्पकार जो प्रति वर्ष ₹5,00,000 से कम का शिल्प निर्यात करते हैं, उन्हें वाणिज्यिक IEC कोड से छूट प्राप्त है।
3. सीमा शुल्क कोड (HS Code): अपने पार्सल पर HS Code 9701 (मूल हस्तशिल्प चित्र) का उपयोग करें, जिस पर अमेरिका, यूरोपीय संघ और ब्रिटेन में शून्य अथवा रियायती शुल्क लगता है।
4. तापमान व नमी से बचाव: हवाई मालवाहक तापमान के उतार-चढ़ाव से बचाने के लिए वाटरप्रूफ बायो-रैप में डबल पैक करें।` : `Exporting your ${craft} to overseas art collectors through Aaroh:

1. Automatic Documentation:
   Aaroh automatically generates the Postal Bill of Export (PBE) and customs declaration for international orders.
2. IEC Code Exemption:
   Individual folk artisans shipping personal craft packages valued under ₹5,00,000 annually are exempt from requiring a commercial Import-Export Code (IEC).
3. Customs Harmonized Code (HS Code):
   Ensure your parcels use HS Code 9701 (Original hand-paintings/drawings) or HS Code 9703 (Original sculptures/statuary), which enjoy zero or concessional import duties in the USA, EU, and UK.
4. Moisture & Transit Protection:
   Double-bag in waterproof bio-poly wrap to withstand cargo aircraft temperature fluctuations.`;
      artisanTip = isHindiMode ? "सुझाव: अपनी क्षेत्रीय भाषा में हस्तलिखित शुभकामना कार्ड साथ भेजने से विदेशी खरीदार बार-बार ऑर्डर देते हैं।" : "Tip: Including a handwritten blessing card in your regional script delights international buyers and leads to repeat collectors.";

    } else if (isAskingDescription) {
      category = isHindiMode ? 'कला गाथा एवं विवरण लेखन' : 'Storytelling & Provenance Writing';
      reply = isHindiMode ? `"${title || craft}" के लिए एक आकर्षक कला गाथा कैसे लिखें:

आरोह के "त्रि-स्तरीय सांस्कृतिक आख्यान" का पालन करें:
1. सांस्कृतिक अर्थ: यह रूपांकन क्या संदेश देता है? (उदा. कल्पवृक्ष समृद्धि, मनोकामना पूर्ति और प्रकृति व मानव के बीच संतुलन का प्रतीक है)।
2. भौतिक साधन व सामग्री: प्रयुक्त साधन बताएं (उदा. "धूप में सूखे हस्तनिर्मित लोकता कागज़ पर प्राकृतिक काजल और बांस की बारीक कलम से उकेरा गया")।
3. गुरु शिल्पी की वाणी: अपना व्यक्तिगत समर्पण जोड़ें (उदा. "रांटी गाँव में पीढ़ियों से प्रचलित, बिना किसी पेंसिल रेखांकन के सीधे हाथ से ${laborHours} घंटे में निर्मित")।

कला प्रेमी केवल सजावटी सामान नहीं खरीदते — वे एक अटूट सांस्कृतिक परंपरा का सम्मान करते हैं।` : `How to write a compelling collector story for "${title || craft}":

Follow Aaroh's "Three-Layer Cultural Narrative" structure:
1. The Cultural Meaning: What story does this motif convey? (e.g., Kalpavriksha represents wish-fulfilling abundance, cosmic shelter, and the sacred balance between humankind and nature).
2. The Physical Lineage: Describe the ingredients and tools (e.g., "Rendered on sun-dried handmade Lokta paper using natural soot ink and fine-carved bamboo nibs").
3. The Living Master's Voice: Add your personal dedication (e.g., "Practiced across generations in Ranti village, taking over ${laborHours} hours of freehand drawing without stencil underlays").

Collectors aren't just buying home decor—they are honoring an unbroken living tradition.`;
      artisanTip = isHindiMode ? "सुझाव: आप अपने स्टूडियो के 'ध्वनि व AI आलेख' टूल में हिन्दी में बोल सकते हैं — हम उसे परिष्कृत विवरण में बदल देंगे!" : "Tip: You can use our Studio Voice Draft tool to speak in Hindi or your mother tongue—we will turn your words into polished English listing text!";

    } else if (isAskingPlatform) {
      category = isHindiMode ? 'आरोह निष्पक्ष व्यापार गारंटी' : 'Aaroh Fair-Trade Assurance';
      reply = isHindiMode ? `आरोह की निष्पक्ष व्यापार शिल्पकार गारंटी:

• 100% प्रत्यक्ष भुगतान: पारंपरिक कला दीर्घाओं के 30%–50% कमीशन के विपरीत, आरोह शिल्पकार से 0% कमीशन लेता है।
• एस्क्रो खरीदार सुरक्षा: जब कोई ऑर्डर आता है, तो ग्राहक का भुगतान सुरक्षित एस्क्रो में रहता है ताकि आपको पैकिंग से पहले निश्चितता मिले।
• 48-घंटे में बैंक भुगतान: डिलीवरी की पुष्टि के 48 घंटों के भीतर सीधे NEFT/UPI से राशि आपके खाते में जमा होती है।
• शिल्प धरोहर कोष: पार्सल परिवहन में टूट-फूट की स्थिति में हमारा विशेष कोष आपकी क्षतिपूर्ति करता है।` : `Aaroh's Fair-Trade Artisan Guarantee:

• 100% Direct Payout: Unlike traditional art galleries that take 30%–50% commission, Aaroh charges 0% middleman commission on master artisan sales.
• Escrow Buyer Protection: When an order is placed, customer funds are held in secure escrow so you know payment is guaranteed before packaging.
• 48-Hour Bank Settlement: Payouts are transferred directly via NEFT/UPI within 48 hours of confirmed delivery to the collector.
• Artisan Heritage Fund: In the rare case of transit damage, our dedicated craft heritage fund covers your compensation.`;
      artisanTip = isHindiMode ? "सुझाव: डिलीवरी होते ही तुरंत भुगतान पाने के लिए स्टूडियो सेटिंग्स में अपना UPI या बैंक खाता हमेशा अद्यतन रखें।" : "Tip: Keep your UPI ID or bank account updated in Studio Settings for instant settlement on order deliveries.";

    } else {
      // Intelligent, context-aware conversational fallback
      category = isHindiMode ? 'शिल्प स्टूडियो सलाहकार' : 'Artisan Craft Advisory';
      reply = isHindiMode ? `नमस्ते ${artisanName || 'शिल्पकार जी'}! मैं ${craft} के लिए आपका समर्पित आरोह साथी हूँ।

मैं आपकी अभी इन विषयों में सहायता कर सकता हूँ:
• आपकी सामग्री (₹${rawMaterialCost}) और श्रम (${laborHours} घंटे) के आधार पर "${title || 'आपकी कृति'}" की सटीक अंतिम कीमत
• प्रामाणिक प्राकृतिक रंगों के नुस्खे (काजल, मजीठ, हल्दी, शंख भस्म)
• हस्तशिल्प बोर्ड के साथ अपने GI टैग का चरणबद्ध पंजीकरण
• कूरियर पार्सल में शून्य टूट-फूट सुनिश्चित करने के लिए सुरक्षित पैकिंग विधियाँ
• कला प्रेमियों को आकर्षित करने वाली सांस्कृतिक गाथा और विवरण लिखना

आप अभी अपने स्टूडियो के लिए क्या जानना चाहते हैं?` : `Namaste ${artisanName}! I am your dedicated Aaroh Saathi for ${craft}.

I can assist your studio right now with:
• Calculating the exact fair price for "${title || 'your creation'}" (based on your ₹${rawMaterialCost} materials & ${laborHours}h labor)
• Formulating authentic natural pigment recipes (Kajal, Manjistha, Turmeric, Conch shell)
• Step-by-step registration for your official GI Tag with the Handicrafts Board
• Safe packaging methods to ensure zero breakage during courier transit
• Crafting cultural storytelling descriptions that captivate conscious collectors

What specific studio question can I help you with right now?`;
      artisanTip = isHindiMode ? "सुझाव: सटीक गणना के लिए आप 'मेरी अंतिम कीमत क्या है?' या 'सुरक्षित पैकिंग कैसे करें?' जैसे प्रश्न पूछ सकते हैं!" : "Tip: You can ask specific questions like 'what is my final price?' or 'how to ship without breakage?' for exact tailored numbers!";
    }

    res.json({
      success: true,
      category,
      reply,
      artisanTip
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// 4. ML PRICING PREDICTION MODEL
// ============================================================================

router.post('/pricing-predict', (req, res) => {
  try {
    const {
      craftType = 'madhubani',
      materialsCost = 450,
      hoursWorked = 16,
      hourlyWage = 220,
      packagingCost = 250,
      shippingCost = 350,
      dimensionsSqInches = 432, // 18x24
      artisanTier = 'experienced', // 'master' | 'experienced' | 'emerging'
      hasGiTag = true,
      complexityScore = 1.4 // 1.0 (simple) to 2.5 (museum grade)
    } = req.body;

    // Rarity multiplier by craft heritage
    const CRAFT_RARITY_INDEX = {
      'rogan': 2.2, // Ultra rare (single family in Nirona)
      'dokra': 1.6, // Ancient lost-wax metallurgy
      'pattachitra': 1.5, // Intricate miniature brushwork on treated cloth
      'madhubani': 1.3,
      'blue-pottery': 1.4,
      'warli': 1.25,
      'gond': 1.3,
      'kalamkari': 1.45
    };

    const rarityMult = CRAFT_RARITY_INDEX[craftType.toLowerCase()] || 1.3;
    const tierMult = artisanTier === 'master' ? 1.35 : (artisanTier === 'experienced' ? 1.15 : 1.0);
    const giMult = hasGiTag ? 1.15 : 1.0;

    // Base production cost
    const directLaborCost = Number(hoursWorked) * Number(hourlyWage);
    const totalBaseProductionCost = Number(materialsCost) + directLaborCost + Number(packagingCost) + Number(shippingCost);

    // ML regression weighted formula
    const recommendedFairPrice = Math.round(
      totalBaseProductionCost * rarityMult * tierMult * giMult * (0.85 + (Number(complexityScore) * 0.15))
    );

    // Guaranteed minimum artisan wage (at least 70% of final retail)
    const directArtisanPayout = Math.round(recommendedFairPrice * 0.78);
    const galleryCollectorPrice = Math.round(recommendedFairPrice * 1.45);

    res.json({
      success: true,
      pricing: {
        recommendedFairPrice,
        directArtisanPayout,
        galleryCollectorPrice,
        directArtisanPercentage: 78,
        costBreakdown: {
          materialsCost: Number(materialsCost),
          directLaborCost,
          packagingCost: Number(packagingCost),
          shippingCost: Number(shippingCost),
          culturalHeritagePremium: recommendedFairPrice - totalBaseProductionCost
        },
        modelParameters: {
          craftRarityMultiplier: rarityMult,
          artisanTierMultiplier: tierMult,
          giCertificationPremium: giMult,
          complexityScore: Number(complexityScore)
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
