

import { Appbar } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';
import type { StackHeaderProps } from '@react-navigation/stack';

// Oma yläpalkki, joka saa navigoinnin ja näkymän tiedot Stack.Navigatorilta

export default function CustomPalkki({
    navigation,
    route,
    options,
    back,
}: StackHeaderProps) {

    
    const title = getHeaderTitle(options, route.name);
    //Takaisin painike

    return (
        <Appbar.Header>
            {/* Näyttää takaisin-painikkeen vain, jos historiassa on sivu, johon palata */}
            
            {back && <Appbar.BackAction onPress={navigation.goBack} />}

            
            <Appbar.Content title={title} />

            {/* Näyttää siirtymäpainikkeen Second-sivulle vain, kun ei ole takaisin-näkymää (esim. Home-sivulla) */}
            {!back && (
                <Appbar.Action
                    icon="arrow-right"
                    onPress={() => navigation.navigate('Second')}
                />
            )}
        </Appbar.Header>
    );
}
