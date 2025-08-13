import {Image, Text, TouchableOpacity, View} from "react-native";
import {Link} from "expo-router";

interface Movie {
    id: number;
    poster_path: string;
    title: string;
    release_date: string;
    adult: boolean;
    overview: string;
    backdrop_path: string;
    genre_ids: number[];
    original_language: string;
    original_title: string;
    popularity: number;
    vote_average: number;
    vote_count: number;
    video: boolean;
}

export const MovieCard = ({id, poster_path, title, vote_average, release_date}: Movie) => {
    return (
        <Link href={`/movie/${id}`} asChild={true}>
            <TouchableOpacity className={'w-[30%]'}>
                <Image className={'h-52 rounded-lg object-cover'} resizeMode={'cover'}
                       source={{uri: poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'https://placehold.co/600x400/1a1a1a/ffffff.png'}}/>
                <Text className={'text-sm font-bold text-white mt-2'}>{title}</Text>
                <Text className="text-sm text-gray-300 mt-1">
                    {release_date?.split('-')[0]} • ⭐ {vote_average.toFixed(1)}
                </Text>
            </TouchableOpacity>
        </Link>
    );
};
