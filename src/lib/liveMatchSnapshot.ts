// Anonymized live match weapon-skin & buddy snapshot (no player names, Riot IDs, or PUUIDs)
export interface SnapshotWeaponSlot {
  weaponLabel: string;
  skinName: string;
  skinImage: string | null;
  isCustomSkin: boolean;
  buddyName: string;
  buddyImage: string | null;
}

export interface SnapshotArsenal {
  sidearms: SnapshotWeaponSlot[];
  smgs: SnapshotWeaponSlot[];
  shotguns: SnapshotWeaponSlot[];
  melee: SnapshotWeaponSlot[];
  rifles: SnapshotWeaponSlot[];
  snipers: SnapshotWeaponSlot[];
  heavies: SnapshotWeaponSlot[];
}

export interface SnapshotMatchPlayer {
  id: string;
  team: "BLUE" | "RED";
  agentName: string;
  agentUuid: string;
  agentIconUrl: string;
  arsenal: SnapshotArsenal;
}

export const LIVE_MATCH_MAP = "HAVEN";
export const DEFAULT_SELECTED_PLAYER_ID = "blue-1";
export const LIVE_MATCH_PLAYERS: SnapshotMatchPlayer[] = [
  {
    "id": "blue-1",
    "team": "BLUE",
    "agentName": "JETT",
    "agentUuid": "add6443a-41bd-e414-f6ad-e58d267f4e95",
    "agentIconUrl": "https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "Popstar Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3d1e1a59-422c-7964-08e5-a58c0820f929/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "DÂHİ ÇOCUK SHORTY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/eb54deca-4ae4-07c5-f506-8f9f2ec6331b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "KESKİN KANAT FRENZY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/8a7f5a9a-4865-8908-93bd-1f96f04ec8c3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kapanış: Mini Meka Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/6b68abfd-41e8-7202-9f73-d1952e02f884/displayicon.png"
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "4. Seviye Gaia'nın İntikamı Ghost (Stil 2 - Yeşil)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/1fce96b9-4043-3ce8-e5e2-b4870405f6f0/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Dostapot Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/bb19dd92-4d45-cb6a-51fd-718eeb08d1a1/displayicon.png"
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Standart BANDIT",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ff308f94-427d-e6d3-8fcb-258f5d4c2c29/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "4. Seviye Anomali Sheriff (Stil 1 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/78c77ae1-4987-223d-720e-c596cd1f3a6c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BÖLÜM 03: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/4f7f7c26-4c84-60ce-c2f8-02a7726428b5/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Süvari Stinger",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/81460fb0-45df-800e-1203-5193c70c9c33/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "4. Seviye Anomali Spectre (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/9c0f0344-4582-176f-8920-3a947e968675/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "HAVALI BUCKY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/0e383715-4dd6-4743-b69c-59aee968a865/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "KARAKOL JUDGE",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/1d01f834-43c6-f2ba-ad12-feaf075be7e3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "Uzaylı Avcısı Bıçağı",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/37714c64-482b-d68d-f704-139156a2577c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Frekans Bulldog",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e769943f-401e-dcf6-4036-4a86eb2e121d/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "Yoonseul Guardian",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/bd8a65e3-49f0-c583-5676-01826902cb2c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BOMBACIK UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/7d1864a2-4796-ac3c-a49f-7588ae17ed18/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "4. Seviye Sırçiçeği Phantom (Stil 1 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/8e29fac1-47fb-79a1-e3ac-c88e5494d348/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Arcane Poro Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9ba23ae7-4e2f-635e-f6c3-159eb91414cc/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Asil Vandal (Stil 2 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/cd3ebdc1-4858-efda-6cee-c683726f8ca9/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 09: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/e5cbb434-4f36-7777-15fa-1c84a2e40677/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "Kübik Kurbağa Marshal",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/8502c2a0-439b-89bb-4f04-a09611b01ab9/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Ecelin Isırığı Outlaw (Stil 2 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/be951a45-4d2b-43d5-1182-9394018a9278/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "HAVALI OPERATOR",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/9d5173ed-4a57-eae5-fe88-159fa472aec9/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Yoonseul Ares",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/07a5f73d-47ea-415d-719f-44aaf6854a28/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Prizma III Odin",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b8bf7a9c-4724-a090-31b2-79b2211a6079/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ]
    }
  },
  {
    "id": "blue-2",
    "team": "BLUE",
    "agentName": "CHAMBER",
    "agentUuid": "22697a3d-45bf-8dd7-4fec-84a9e28c69d7",
    "agentIconUrl": "https://media.valorant-api.com/agents/22697a3d-45bf-8dd7-4fec-84a9e28c69d7/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "Prizma III Classic (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d279cbae-4c90-4f50-5654-48b6f91b150b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 06: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/43574983-4acf-df95-60ad-81908b90af31/displayicon.png"
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Hızlı ve Ölümcül Shorty",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a1f3c919-432c-05f4-0afe-52a3a9c2475c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VUR ÇEKİCİ UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/98a2fa9e-4e66-eec9-8b13-298498862f28/displayicon.png"
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Koalisyon: Kobra Frenzy (Stil 2 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a7ec5c43-4500-98d2-fefc-cdbcbf8c0c60/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 06: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/43574983-4acf-df95-60ad-81908b90af31/displayicon.png"
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "4. Seviye Fatih Ghost (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/c208e6a1-4bb8-e1d9-6943-848db2aaf3bb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 04: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/b79a11a6-4c82-9078-0519-2eba4d2f794e/displayicon.png"
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Standart BANDIT",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ff308f94-427d-e6d3-8fcb-258f5d4c2c29/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "Bölüm 08: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9403c748-4c1a-d276-79b4-2f85b39ba5ad/displayicon.png"
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "4. Seviye Anomali Sheriff (Stil 2 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/47cd743f-4fab-88b9-5341-668bc62c0983/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 04: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/b79a11a6-4c82-9078-0519-2eba4d2f794e/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Şematik Stinger",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/6d4c4e7b-4936-166b-f4c2-e8b01b5130fc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 09: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/e5cbb434-4f36-7777-15fa-1c84a2e40677/displayicon.png"
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "Hızlı ve Ölümcül Spectre (Stil 2 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/c6338f8e-4c52-cfe4-e625-9c84772406f2/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BOBA ÇAYI UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/58584a97-4839-3cb0-6f21-02809648df92/displayicon.png"
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Işık Dalgası Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/57e0882d-44c2-c87a-f9ee-10a6fd156da8/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Koca Fıçı Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9455dcb7-4cc4-e0e8-e24d-ff88d6533ba6/displayicon.png"
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Standart JUDGE",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b71ae8d6-44bb-aa4c-0d2a-dc9ed9e66410/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "VUR ÇEKİCİ UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/98a2fa9e-4e66-eec9-8b13-298498862f28/displayicon.png"
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "VCT 2025 Karambit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/12bd3231-49f5-a7d8-501f-698abb4b72ad/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Hızlı ve Ölümcül Bulldog",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e4e3aa91-444c-38d4-f485-e9a562d32d95/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 08: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9403c748-4c1a-d276-79b4-2f85b39ba5ad/displayicon.png"
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "ŞAKIYANÇELİK GUARDIAN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/09ad889f-4f6b-038e-9b72-23a8203f393f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 05: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/642f6531-4fb5-bb3d-79f7-4db395625b51/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "ANOMALİ PHANTOM",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/36d14ec2-4376-a355-ad98-bdbc9b4b9e9a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BÖLÜM 03: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/4f7f7c26-4c84-60ce-c2f8-02a7726428b5/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Yağmacı Vandal (Stil 2 - Siyah)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/db4461e5-40dd-1173-3b64-e5836f92f4dd/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BÖLÜM 03: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/4f7f7c26-4c84-60ce-c2f8-02a7726428b5/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "ŞAKIYANÇELİK MARSHAL",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4156c0b0-44b8-7ea9-6707-75aec36ec5fb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "ÇAKI UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/cbc43eac-44f5-9bd6-f0dd-40954a12b709/displayicon.png"
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Standart OUTLAW",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/66c8d241-4f7c-6652-3aaa-51bafffbd493/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "Bölüm 09: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/e5cbb434-4f36-7777-15fa-1c84a2e40677/displayicon.png"
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Yağmacı Operator (Stil 3 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4244d37b-4129-175d-a2dc-98a8e1de89c6/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 05: Ölümsüzlük Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/642f6531-4fb5-bb3d-79f7-4db395625b51/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Standart ARES",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b33de820-4061-8b85-31ce-808f1a2c58f5/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Şematik Odin",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/46afaf58-410c-661b-85d1-9eaafb4185b2/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kapanış: Bulldog Eco Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/d3430d08-4daa-a9bf-d2f9-c3abe79c76f2/displayicon.png"
        }
      ]
    }
  },
  {
    "id": "blue-3",
    "team": "BLUE",
    "agentName": "CLOVE",
    "agentUuid": "1dbf2edd-4729-0984-3115-daa5eed44993",
    "agentIconUrl": "https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "VCT x C9 Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/21f01f86-4a71-2cba-5566-5cbc7503e553/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VCT x C9 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/72ebd023-47be-7aa0-efef-0aa9b029dbe0/displayicon.png"
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Yadigâr Shorty (Stil 2 - Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/bca03771-454a-cb3c-9161-c6a53dea13ff/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "ÖLÜMSÜZ GÜL UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9ea89ec3-4cb5-40f1-27af-f3983af8ab4d/displayicon.png"
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "ATEŞ PÜSKÜREN FRENZY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/5a649a38-4c12-fb73-fc12-9f975495716f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "3. Seviye Özel Harekât Ghost (Stil 2 - Mavi Kamuflaj)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d7753012-4323-4ebf-d516-c78393664b79/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "TAKTİKSEL AYI UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/5224eeaf-4387-0750-eb5c-0da41a9b243c/displayicon.png"
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Son Sürat Bandit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/aa3cc912-4a9c-7d99-b458-ccae301a87be/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "Seri Tetik Sheriff",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/6c75e3ae-4500-a127-b0ab-349cd9583539/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Champions 2024 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/6d3a301e-4a79-105d-7a25-32bc5f921950/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "4. Seviye Kaosun Başlangıcı Stinger (Stil 3 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a7c03e3b-48b2-7d7e-fb00-70aa1c168dba/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Son Işık Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/60daddd1-4b86-6fe0-3808-9d9b963ad051/displayicon.png"
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "4. Seviye Asil Spectre (Stil 3 - Sarı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4c67e98b-4e1f-9f53-3163-16b393849f9d/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Champions 2024 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/6d3a301e-4a79-105d-7a25-32bc5f921950/displayicon.png"
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Son Sürat Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/11c0e2ec-429e-bd4b-8b8a-759d5587026b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Ahşap Judge",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/11f42c0a-4b6c-982e-8477-d5b55a329d43/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "Champions 2026 Yelpazesi",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b71c896b-48ff-8151-bfee-9bb8f64ebb8a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "4. Seviye Kaosun Başlangıcı Bulldog (Stil 2 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b1a56b78-4266-b0a2-2d7d-f4aac4deec18/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "ÇAKI UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/cbc43eac-44f5-9bd6-f0dd-40954a12b709/displayicon.png"
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "4. Seviye Fatih Guardian (Stil 1 - Yeşil)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/6c21b2dd-4d36-7bb6-667b-e5874b7bda13/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VCT x C9 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/72ebd023-47be-7aa0-efef-0aa9b029dbe0/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "Champions 2024 Phantom",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3e4ff383-493d-4f52-ba0b-6a9df9e6bef8/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 08: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9403c748-4c1a-d276-79b4-2f85b39ba5ad/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Seri Tetik Vandal (Stil 1 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/136b7cb7-404f-5e50-9384-ad92de2c2a6f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 08: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9403c748-4c1a-d276-79b4-2f85b39ba5ad/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "4. Seviye Kuronami Marshal (Stil 2 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3dc9486b-4785-5393-c9b7-5fb3f9a7312c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Champions 2026 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/eb86ef90-485a-f84e-3478-a7b5a9bac61b/displayicon.png"
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "4. Seviye Şimşek Outlaw (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/c900ef9d-4573-63a8-b7a2-73be5017de15/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Champions 2026 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/eb86ef90-485a-f84e-3478-a7b5a9bac61b/displayicon.png"
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Yağmacı Operator (Stil 2 - Siyah)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/319d9f49-46a9-be17-9b08-cfb1a766fa37/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Champions 2025 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/1df10e5f-471b-9a3d-46a9-058231b00e9a/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Elysium'un Anahtarları Ares",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/8c219c09-479c-6f0e-a8cc-668f4a9e9d22/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "4. Seviye Asil//2.0 Odin (Stil 1 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ed34c641-4f1d-e38f-0018-4cb11fed9ee7/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Champions 2025 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/1df10e5f-471b-9a3d-46a9-058231b00e9a/displayicon.png"
        }
      ]
    }
  },
  {
    "id": "blue-4",
    "team": "BLUE",
    "agentName": "GEKKO",
    "agentUuid": "e370fa57-4757-3604-3648-499e1f642d3f",
    "agentIconUrl": "https://media.valorant-api.com/agents/e370fa57-4757-3604-3648-499e1f642d3f/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "Asil Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d9dce0ec-464c-df67-63a3-1f9a05d322ad/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 09: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/5b5e181b-44c6-dc72-0f04-0e88cf0f95a2/displayicon.png"
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Başlangıç Shorty",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/25533658-431e-9634-6cb5-c7b94e535c87/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Havai Frenzy (Stil 1 - Krem Rengi/Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ed6d508b-46e9-e99b-53d9-dc99bcfa7616/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "Altın Kanat Ghost",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2679f649-4492-4442-da6e-a5b841bf9ed2/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Standart BANDIT",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ff308f94-427d-e6d3-8fcb-258f5d4c2c29/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "Destanyazan Sheriff",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a239aa4c-4757-2621-bd06-519dfdde018d/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "SUALTI STINGER",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f130ea97-4a39-9a50-cb54-56993b7d4bbe/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "Havai Spectre (Stil 2 - Mor/Gri)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4995dd99-469b-b3b2-093a-9c839b9e7d8b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Başlangıç Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f3d8dfc5-4c46-4219-189b-3d91c9d1629a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Altın Kanat Judge",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/088abb71-4dba-3ce9-9dcb-dcba15c42327/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "Uzaylı Avcısı Bıçağı",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/37714c64-482b-d68d-f704-139156a2577c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "K/TAK BULLDOG",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/286a59dc-4494-889c-59c9-ef8604539eed/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "1 NUMARALI HAYRAN UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/6bcf274b-4699-bdf3-1c99-9aa673cba935/displayicon.png"
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "Havai Guardian (Stil 3 - Yeşil/Siyah)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/c95fcc38-45a0-a6f5-cc54-d6b28f41c937/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 09: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/5b5e181b-44c6-dc72-0f04-0e88cf0f95a2/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "4. Seviye Oni Phantom (Stil 1 - Kumo)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b639a920-424b-b855-1e30-7f9b026889f1/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 08: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9403c748-4c1a-d276-79b4-2f85b39ba5ad/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Asil Vandal (Stil 3 - Sarı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d43b8d21-4fb2-1224-1392-53ab6d829ed1/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 08: Yücelik Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9403c748-4c1a-d276-79b4-2f85b39ba5ad/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "ŞAKIYANÇELİK MARSHAL",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4156c0b0-44b8-7ea9-6707-75aec36ec5fb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Standart OUTLAW",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/66c8d241-4f7c-6652-3aaa-51bafffbd493/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "İYON OPERATOR",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/54ea8ba8-4bcb-eb63-70d2-4da7520fade2/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Elektro Aşk Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/2c7679b7-45a8-15e6-2dab-e29e71ba8006/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Altın Kanat Ares",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/69636ccb-4cb8-17a5-d5e9-0db277e53972/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Işık Dalgası Odin (Stil 1 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a5a25319-4159-072f-5555-48824316ef00/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ]
    }
  },
  {
    "id": "blue-5",
    "team": "BLUE",
    "agentName": "YORU",
    "agentUuid": "7f94d92c-4234-0a36-9646-3a87eb8b5c89",
    "agentIconUrl": "https://media.valorant-api.com/agents/7f94d92c-4234-0a36-9646-3a87eb8b5c89/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "Galaksi Muhafızı Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/73dedac1-4e8d-e960-07fd-b3896c4e1c44/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Standart SHORTY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/95608504-4c8b-1408-1612-0f8200421c49/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Montaj Frenzy",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/77baf127-4834-1e6b-0e22-7aad3e2f531e/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "Göklerin Hâkimi Ghost",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/9b37dede-4d2d-4fe1-e846-ea85b259adda/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "4. Seviye Göksel Bandit (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e5c64444-419f-f023-7ff5-75865ed873da/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "4. Seviye Seri Tetik Sheriff (Stil 2 - Gümüş)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f253157d-46b8-10e4-f879-b49d8843a7c1/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kapanış: Gecenin Hâkimi Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/e0379a0c-4917-e53d-8262-449135d72f60/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Standart STINGER",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/31bb2115-4c62-d37c-43c4-11b8fee7f212/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "Standart SPECTRE",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a9aaccca-4cdc-02ea-1d7e-89bbacecc0e2/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Standart BUCKY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3d8ffcfe-4786-0180-42d7-e1be18dd1cab/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Standart JUDGE",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b71ae8d6-44bb-aa4c-0d2a-dc9ed9e66410/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "Canavar Kurabiye Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/57235ca8-47c1-9336-4201-35ae1f782e36/displayicon.png"
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "2. Seviye Göksel Sembolü • (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3915af89-410b-bd8f-2676-0c96c9755ed5/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Standart BULLDOG",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/bf35f404-4a14-6953-ced2-5bafd21639a0/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "4. Seviye Göksel Guardian (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/853ba39d-4e46-24d9-a7f7-008d6183d7cb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Göksel Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/0f7bab6f-4658-cb35-ea4d-758634c4b14a/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "Standart PHANTOM",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/52221ba2-4e4c-ec76-8c81-3483506d5242/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Göksel Vandal (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/56aa2aaa-4555-b3bb-e0c4-1284a8cb55dc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Göksel Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/0f7bab6f-4658-cb35-ea4d-758634c4b14a/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "4. Seviye Göksel Marshal (Stil 2 - Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e94b435b-4c9e-e52a-5148-3a9a21547a4f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Standart OUTLAW",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/66c8d241-4f7c-6652-3aaa-51bafffbd493/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Cesur Yürek Operator (Stil 1 - Günbatımı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/83fef7fb-4ff3-90d1-1ffc-4f91b739fa87/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kapanış: Gecenin Hâkimi Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/e0379a0c-4917-e53d-8262-449135d72f60/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Standart ARES",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b33de820-4061-8b85-31ce-808f1a2c58f5/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Standart ODIN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2f93861d-4b2f-2175-af0c-3ba0c736e257/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "BEYAZ ŞAPKA UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/abd3d1c7-42b6-46fc-35d2-ac9cf1f33607/displayicon.png"
        }
      ]
    }
  },
  {
    "id": "red-1",
    "team": "RED",
    "agentName": "CLOVE",
    "agentUuid": "1dbf2edd-4729-0984-3115-daa5eed44993",
    "agentIconUrl": "https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "4. Seviye Yitik Classic (Stil 1 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/cd380fae-4628-5a94-b9cb-10bb10bd4804/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "İkililer Günü Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/04c5b7dd-40a2-643e-b34f-3e88a533ea4e/displayicon.png"
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Kalp Avcısı Shorty",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/9b5d06ff-4d88-2a95-afce-96a228cbb8bf/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Şanslı Yıldız Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/438908b8-4185-de18-6d1c-efa99b7376e3/displayicon.png"
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Havai Frenzy (Stil 1 - Krem Rengi/Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ed6d508b-46e9-e99b-53d9-dc99bcfa7616/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Şanslı Yıldız Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/438908b8-4185-de18-6d1c-efa99b7376e3/displayicon.png"
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "4. Seviye Ayakashi Ghost (Stil 2 - Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/146c5a32-4641-d43e-49bf-efa384a4f551/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Ayakashi Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/be311f47-4217-1d00-64f0-c49944fe0824/displayicon.png"
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "4. Seviye Göksel Bandit (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/90c68a17-4619-5845-30b6-cf8f866b1273/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Göksel Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/0f7bab6f-4658-cb35-ea4d-758634c4b14a/displayicon.png"
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "4. Seviye Yağmacı Sheriff (Stil 3 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2ba467bc-4df2-4841-bedb-99b17c7bd067/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "PİKSEL KALP UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/d88fa813-4ade-1585-0865-90be2c984214/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Kalp Avcısı Stinger",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/754037f3-45e0-507a-46c1-32ae613a26f0/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kalp Avcısı Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/4e6269cd-40c5-1bbb-4bb9-91b6d2c0d0d4/displayicon.png"
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "Afet Spectre",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2b9bf65a-43df-25d7-71dc-c9a21491653b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Ejderha Geçidi Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/a518311a-4b45-d8ab-bb97-98b4e59f3229/displayicon.png"
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Elektro Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2c782afa-45ae-cb96-370e-95852272b2bb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BOBA ÇAYI UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/58584a97-4839-3cb0-6f21-02809648df92/displayicon.png"
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Ecelin Isırığı Judge (Stil 2 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/17e8c032-43d5-3e8f-9e66-10b23939ccd3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kalp Durduran Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/d37c3064-42f1-5f25-f894-4194a98c464c/displayicon.png"
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "2. Seviye Kogitsune (Stil 3 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d8323b21-4661-1f2b-107b-70a1c77ac851/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Asil Bulldog",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f7d348a1-4119-34e8-5bce-c2a3623febcc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VALORANT GO! 1. Cilt Reyna Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8975b579-4df4-4b31-4ff0-5db942480054/displayicon.png"
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "4. Seviye Göksel Guardian (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/853ba39d-4e46-24d9-a7f7-008d6183d7cb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Karaçalı Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8a76e135-4ed2-47f4-7aa6-c4bb8610bc2b/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "4. Seviye Radiant Entertainment System Phantom (Stil 1 - Dance Fever)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a9aa0b3b-4f6b-52eb-ce5c-4fae5eb240ab/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kalp Avcısı Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/4e6269cd-40c5-1bbb-4bb9-91b6d2c0d0d4/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Ejderin Buyruğu Vandal (Stil 3 - Obsidiyen)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f1e3a354-4685-edf2-fb6b-9baee0a2e394/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Göksel Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/0f7bab6f-4658-cb35-ea4d-758634c4b14a/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "4. Seviye Göksel Marshal (Stil 2 - Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e94b435b-4c9e-e52a-5148-3a9a21547a4f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Sırçiçeği, V25 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/6baab51b-4e75-bf9d-b67a-628d313043df/displayicon.png"
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Sırçiçeği Outlaw",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/6b6a6645-4f5c-c9fc-b20c-33a025b21ecb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VALORANT GO! 1. Cilt Reyna Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8975b579-4df4-4b31-4ff0-5db942480054/displayicon.png"
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Yağmacı Operator (Stil 3 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4244d37b-4129-175d-a2dc-98a8e1de89c6/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VALORANT GO! 1. Cilt Sage Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/0af262b7-48a1-df12-d445-bd8747efc248/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "4. Seviye Sırçiçeği Ares (Stil 3 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f4c1bdb4-4ac8-7722-0d3a-078228703459/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Lotus Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8d978c09-4745-d294-1c83-9bb36109235e/displayicon.png"
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "4. Seviye Evori Rüyakanatlar Odin (Stil 3 - Pembe)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/85bf962d-43f7-bcee-e2dc-1aa388186b4d/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Lotus Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8d978c09-4745-d294-1c83-9bb36109235e/displayicon.png"
        }
      ]
    }
  },
  {
    "id": "red-2",
    "team": "RED",
    "agentName": "HUSH",
    "agentUuid": "ddd5a15c-4fbe-42fa-3789-11a55ca5ee04",
    "agentIconUrl": "https://media.valorant-api.com/agents/ddd5a15c-4fbe-42fa-3789-11a55ca5ee04/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "VCT26 x BBL Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2349d9e0-467a-7b2d-96bd-37bd3cb60267/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Sarmaş Dolaş Shorty",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/81ea2bb0-40ab-616c-55d1-308a1f7ba7d8/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Standart FRENZY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/dc99ed5a-4d75-87a0-c921-75963ea3c1e1/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "4. Seviye Anomali Ghost (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/5619139a-476c-ee78-f298-6f9b4f8353cd/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Solaryum Bandit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/cf38a9ef-43fd-031d-cba2-2191b0facd2b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "İYON SHERIFF",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d3f81911-44e7-f0c1-cc6c-34bda3bff6d3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "GADDAR ZEVKLER UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/cf194771-4eb6-053e-6c0c-5a80dab14f39/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Sürat Canavarı Stinger",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/405e2a39-41fe-c59a-541c-de85b348f1e1/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "YIL 1 UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/601fe0da-4562-550e-50e7-57b2a6402b5b/displayicon.png"
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "Göklerin Hâkimi Spectre",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/89bc153c-4f73-55ca-53ac-27bfda5b99bf/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Göklerin Hâkimi Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d34ae01e-468e-5e37-448b-f491dbe1f0ef/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Standart JUDGE",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b71ae8d6-44bb-aa4c-0d2a-dc9ed9e66410/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "Asil//2.0 Karambit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/245202ea-46e4-72c3-0864-f08a8207c0c3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Asil Bulldog",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f7d348a1-4119-34e8-5bce-c2a3623febcc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Artizan Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/7ec4e63c-43c9-3077-a8a4-a09b2daed21f/displayicon.png"
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "4. Seviye Kuronami Guardian (Stil 3 - Siyah)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/28f516ce-49ea-2642-658a-65aaaf0d80ef/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Gerilim Koruması Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/17c98849-440c-2ed1-b2ab-4caca1a61a9f/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Asil Warden",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d741a0ca-417a-2665-8b38-6fa72f892c90/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "OneTap'ten ORA Phantom",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/75ab3a8e-471c-00c7-5e38-37ad5e1bff6a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Ragna-Rock Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/cdff7783-4977-f912-1b88-92be8883fc7a/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Kuronami Vandal (Stil 2 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b0113d7e-4417-0264-b5f5-949a8379bb21/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kapanış: Jett'in Rüzgârlığı Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/1c96940e-49ce-fbc3-3171-9cbc83a828f5/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "Kuronami Marshal",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ace6ba33-47b6-8d06-df03-2ca380d78f70/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "4. Seviye Faz Koruyucu Outlaw (Stil 3 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b505c951-47b0-c2e1-db3e-2ab4a77aec15/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Kuronami Operator (Stil 2 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/1721a918-4532-0f8e-8de0-e09e2b45ea8f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Robotavuk Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/001751e9-428d-8d39-3e98-83bd419b67ed/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Standart ARES",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b33de820-4061-8b85-31ce-808f1a2c58f5/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Standart ODIN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2f93861d-4b2f-2175-af0c-3ba0c736e257/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        }
      ]
    }
  },
  {
    "id": "red-3",
    "team": "RED",
    "agentName": "JETT",
    "agentUuid": "add6443a-41bd-e414-f6ad-e58d267f4e95",
    "agentIconUrl": "https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "VCT26 x BBL Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2349d9e0-467a-7b2d-96bd-37bd3cb60267/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VCT x BBL Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/433c58e6-4f58-ee49-b5a7-02a2d131bf18/displayicon.png"
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "4. Seviye Seri Tetik Shorty (Stil 1 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3984a625-411f-2e56-2d8b-32bdb8636700/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "V26K3: Platin Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9fb9164b-4748-98fb-6db0-d8876e94bce0/displayicon.png"
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Montaj Frenzy",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/77baf127-4834-1e6b-0e22-7aad3e2f531e/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "4. Seviye Gaia'nın İntikamı Ghost (Stil 1 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b46355ea-407d-241b-0119-618774f4dbc9/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "VCT x BBL Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/433c58e6-4f58-ee49-b5a7-02a2d131bf18/displayicon.png"
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Solaryum Bandit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/cf38a9ef-43fd-031d-cba2-2191b0facd2b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "İYON SHERIFF",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d3f81911-44e7-f0c1-cc6c-34bda3bff6d3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Son Sürat Stinger",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/6aafb330-4ce9-1545-182b-6fb28a805140/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "4. Seviye Kuronami Spectre (Stil 2 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/624ee141-4154-f406-2604-f5abbbed2887/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kuronami, V26 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/f6beceb8-49a7-7525-d76c-9b9486cd82da/displayicon.png"
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Göklerin Hâkimi Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d34ae01e-468e-5e37-448b-f491dbe1f0ef/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Fırtına Doğan Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/feac86d5-4487-23e7-aaee-a8b699d19926/displayicon.png"
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Veri Bağlantısı Judge",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/8c4cecdb-4d5e-c958-85af-7da41e763910/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "2. Seviye RGX 11z Pro Karambit (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f53ab2fc-46e1-3f0c-1845-24876a8d5efa/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Sarmaş Dolaş Bulldog",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f1a66c3f-4a10-107f-3c4f-909e4e0f62c9/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "4. Seviye Kuronami Guardian (Stil 2 - Beyaz)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3c05313c-479c-5a4a-cfe7-9e8b85d9298a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kuronami, V26 Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/f6beceb8-49a7-7525-d76c-9b9486cd82da/displayicon.png"
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Veri Bağlantısı Warden",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d61a0c72-49e4-8dae-b002-47ac4ae1b7dc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "4. Seviye Özel Harekât Phantom (Stil 1 - Kırmızı Kamuflaj)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/de24bd21-4a2c-148b-f20a-0b83ca55ac12/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "V26K3: Platin Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/9fb9164b-4748-98fb-6db0-d8876e94bce0/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "5. Seviye RGX 11z Pro Vandal (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/700f04e0-41dd-7e10-4103-ab9af60d3447/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "4. Seviye Kuronami Marshal (Stil 1 - Mor)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/51fb7c61-4d29-577a-2334-319def7edb97/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Kim Alır Ustası: ¡Rico, po! Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8eff26ad-4e69-663c-cbdd-74b4e5897c08/displayicon.png"
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Gurme Outlaw",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/52374aea-4db0-3dd2-105d-a9a9031867af/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Tarz Ayıcık Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/ca9a4ca5-48a2-591d-0ac4-918e89d37171/displayicon.png"
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Ejder Ateşi Operator (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/a8b125e5-4e33-953d-d02c-37ad9e284b6a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Nugget Adam Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/010cfee6-43bf-2a2e-caa9-cfbe3a67d1cf/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Ejderha Geçidi Ares",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/76d4cfc8-4830-9ce5-9632-a3bb86557ad7/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Sinsi Odin",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d2a6429f-4d7a-a70f-3a0e-7f8303773b7a/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ]
    }
  },
  {
    "id": "red-4",
    "team": "RED",
    "agentName": "KILLJOY",
    "agentUuid": "1e58de9c-4950-5125-93e9-a0aee9f98746",
    "agentIconUrl": "https://media.valorant-api.com/agents/1e58de9c-4950-5125-93e9-a0aee9f98746/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "VCT25 x PRX Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/bb2e15e6-465e-6069-e53b-3bb21f232022/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "Yadigâr Shorty",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/51434a16-43ec-dc28-64c5-9cb7d9be8da5/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Montaj Frenzy",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/77baf127-4834-1e6b-0e22-7aad3e2f531e/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "Gaia'nın İntikamı Ghost",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/47424591-4a33-eb97-f90e-78998bfe2d41/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "4. Seviye Göksel Bandit (Stil 1 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e5c64444-419f-f023-7ff5-75865ed873da/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Göksel Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/0f7bab6f-4658-cb35-ea4d-758634c4b14a/displayicon.png"
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "Sırçiçeği Sheriff",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d5f4a19d-4383-117c-9756-b39a8383bad2/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Işıkkıran Stinger",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/47a48900-401d-e809-c8cb-2fbf57bee6ba/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "4. Seviye Özel Harekât Spectre (Stil 1 - Kırmızı Kamuflaj)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b567c4f8-4789-a563-8225-0b8a3312f202/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Göklerin Hâkimi Bucky",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d34ae01e-468e-5e37-448b-f491dbe1f0ef/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Taktilonca Judge",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/1fbe3e5d-42e6-1319-dc06-80aefa103d17/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BOMBACIK UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/7d1864a2-4796-ac3c-a49f-7588ae17ed18/displayicon.png"
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "VCT 2025 Karambit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/12bd3231-49f5-a7d8-501f-698abb4b72ad/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "Veri Bağlantısı Bulldog",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ef997d0c-4e92-2fd2-0d8b-5b8f04e9b96d/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "4. Seviye Asil Guardian (Stil 2 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e866f273-4acc-806f-becd-56a6bef48fbc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Veri Bağlantısı Warden",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/d61a0c72-49e4-8dae-b002-47ac4ae1b7dc/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "Spectrum Phantom",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e9014a77-4a74-4ea7-999c-44b0d0f84daa/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "4. Seviye Yağmacı Vandal (Stil 2 - Siyah)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/db4461e5-40dd-1173-3b64-e5836f92f4dd/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "4. Seviye Karaçalı Marshal (Stil 1 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/69a61c11-4c64-8056-5c20-7bb56a58e7e3/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "Ecelin Isırığı Outlaw",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2800c7ad-4cbd-5b5f-e704-e98615e216f6/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "İYON OPERATOR",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/54ea8ba8-4bcb-eb63-70d2-4da7520fade2/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Lotus Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/8d978c09-4745-d294-1c83-9bb36109235e/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "9 Canlı Ares",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/03658360-4ce5-a08c-50af-aebdfe0427b9/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Yadigâr Odin",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4ecd0d3e-48ec-3939-780d-6fb1bd706507/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ]
    }
  },
  {
    "id": "red-5",
    "team": "RED",
    "agentName": "SOVA",
    "agentUuid": "320b2a48-4d9b-a075-30f1-1f93a9b638fa",
    "agentIconUrl": "https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/displayicon.png",
    "arsenal": {
      "sidearms": [
        {
          "weaponLabel": "CLASSIC",
          "skinName": "Prizma III Classic",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/f2dfd614-4a97-ffae-cc4a-f6b8f581d90d/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHORTY",
          "skinName": "ALTIN AFET SHORTY",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/ef08044d-4934-a38f-0ff9-63886354d59b/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "KARDAN KANKA UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/2179e882-430e-be93-b909-bba9568e66af/displayicon.png"
        },
        {
          "weaponLabel": "FRENZY",
          "skinName": "Işık Dalgası Frenzy (Stil 3 - Gri)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/2b8b1f40-43bb-72e2-e836-4d93dda662cb/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "BOBA ÇAYI UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/58584a97-4839-3cb0-6f21-02809648df92/displayicon.png"
        },
        {
          "weaponLabel": "GHOST",
          "skinName": "4. Seviye Fatih Ghost (Stil 1 - Yeşil)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/9acf9e55-46b9-5061-f1e7-4fa996fb96c1/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "ASMA KİLİT UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/73466a36-43e4-232f-63be-c390f8c5e139/displayicon.png"
        },
        {
          "weaponLabel": "BANDIT",
          "skinName": "Ruh Patlaması Bandit",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/716281c1-454d-d454-142d-03ae37b913ce/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "SHERIFF",
          "skinName": "4. Seviye Anomali Sheriff (Stil 2 - Kırmızı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/47cd743f-4fab-88b9-5341-668bc62c0983/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Ragna-Rock Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/cdff7783-4977-f912-1b88-92be8883fc7a/displayicon.png"
        }
      ],
      "smgs": [
        {
          "weaponLabel": "STINGER",
          "skinName": "Elektro Stinger (Stil 2 - Sarı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/55f6b4be-464a-e079-6ac7-94927ee403f5/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "USLU KÖPÜŞ BRUNO UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/09f1c54f-4c4a-6338-424d-ef9378fe9885/displayicon.png"
        },
        {
          "weaponLabel": "SPECTRE",
          "skinName": "Hızlı ve Ölümcül Spectre (Stil 1 - Sarı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/6c333ebc-4f9e-2f43-72b9-799bf4eb0856/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "ŞAKIYANÇELİK UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/05b6bc52-4bc1-6568-1c1b-53830b2cf57e/displayicon.png"
        }
      ],
      "shotguns": [
        {
          "weaponLabel": "BUCKY",
          "skinName": "Elektro Bucky (Stil 2 - Sarı)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/8c6cbe68-4ca1-2ee3-177e-c6bbffdba724/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "TONTİŞ DONDURMA UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/461ee5bc-4325-67f1-9e3f-42952fb8f898/displayicon.png"
        },
        {
          "weaponLabel": "JUDGE",
          "skinName": "Ebruli Judge",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/0256ac78-466b-ea4a-4bdf-c3908c0e7e83/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "melee": [
        {
          "weaponLabel": "YAKIN DÖVÜŞ SİLAHI",
          "skinName": "2. Seviye RGX 11z Pro Karambit (Stil 2 - Mavi)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/3013ae29-4ad9-f264-c2f9-eb99c9cf9242/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ],
      "rifles": [
        {
          "weaponLabel": "BULLDOG",
          "skinName": "SUALTI BULLDOG",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/e455f87b-4afc-f2ea-22de-5ab5fe7ef7f5/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "GUARDIAN",
          "skinName": "ALTIN AFET GUARDIAN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/5e4d839c-4f56-5173-088e-5cac4a2e5e67/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "WARDEN",
          "skinName": "Standart WARDEN",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/44b01f26-4569-0161-681f-e2a677f317ff/fullrender.png",
          "isCustomSkin": false,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "PHANTOM",
          "skinName": "4. Seviye Oni Phantom (Stil 3 - Tsubame)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/32dfe871-4906-d2ce-4835-2d99aaa52f84/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bu Dünyanın Yabancısı Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/03e30963-44eb-491c-8d0f-3ba19822b650/displayicon.png"
        },
        {
          "weaponLabel": "VANDAL",
          "skinName": "Karaçalı Vandal",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/75ea21d8-453d-ef05-47d4-948bf221bdae/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "Bölüm 05: Elmas Uğuru",
          "buddyImage": "https://media.valorant-api.com/buddylevels/5d1048d4-4222-2ef8-aadc-74a18f9cc615/displayicon.png"
        }
      ],
      "snipers": [
        {
          "weaponLabel": "MARSHAL",
          "skinName": "ALTIN AFET MARSHAL",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/609f948b-4d2e-99ee-631e-b98a74468877/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OUTLAW",
          "skinName": "4. Seviye Yıldız Belası Outlaw (Stil 2 - Siyah)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/9c0d3fa2-4d12-ba80-947d-cbbbb2e1e39c/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "OPERATOR",
          "skinName": "4. Seviye Yitik Operator (Stil 1 - Altın)",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/5f4634b4-41e3-1f48-4251-778091198113/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "ZAR SÜSÜ UĞURU",
          "buddyImage": "https://media.valorant-api.com/buddylevels/f7005d97-4328-d473-dbb5-068a192f4f3a/displayicon.png"
        }
      ],
      "heavies": [
        {
          "weaponLabel": "ARES",
          "skinName": "Uzaydelen Ares",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/4aac3ed7-461d-1b10-5107-0a952f2c4c5f/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        },
        {
          "weaponLabel": "ODIN",
          "skinName": "Solarex Odin",
          "skinImage": "https://media.valorant-api.com/weaponskinchromas/b6ead618-4576-89e3-e4bd-56af93121329/fullrender.png",
          "isCustomSkin": true,
          "buddyName": "",
          "buddyImage": null
        }
      ]
    }
  }
];
