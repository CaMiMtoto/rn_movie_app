import {Link, useRouter} from "expo-router";
import {ActivityIndicator, FlatList, Image, ScrollView, Text, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {SearchBar} from "@/components/SearchBar";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import {MovieCard} from "@/components/MovieCard";

export default function Index() {

    const router = useRouter();
    const {data: movies, loading: moviesLoading, error: moviesError} = useFetch(() => fetchMovies({query: ''}))

    return (
        <View className="flex-1 bg-primary ">
            <LinearGradient
                colors={["#3e3360", "#0d0a1a"]} // example accent gradient
                start={{x: 0, y: 0}} // top
                end={{x: 0, y: 1}}   // bottom
                className="flex-1 z-0 relative">
                <ScrollView className={'flex-1 px-5'} showsVerticalScrollIndicator={false} contentContainerStyle={{
                    minHeight: '100%', paddingBottom: 10
                }}>
                    <Image source={require('../../assets/images/logo.png')}
                           className=" mt-20 mb-5 object-contain mx-auto w-10 h-10"/>

                    {moviesLoading && (
                        <ActivityIndicator
                            size="large"
                            color="#0000ff"
                            className="mt-10 self-center"
                        />
                    )}

                    {!moviesLoading && moviesError && (
                        <Text className="self-center text-white">
                            Error: {moviesError?.message}
                        </Text>
                    )}

                    {!moviesLoading && !moviesError && (
                        <View className="flex-1 mt-5">
                            <SearchBar
                                onPress={() => router.push("/search")}
                                placeholder="Search for a movie"
                            />
                            <Text className="text-lg text-white font-bold mt-5 mb-3">
                                Latest Movies
                            </Text>
                            <FlatList data={movies}
                                      renderItem={({item}) => (
                                          <MovieCard {...item}/>
                                      )}
                                      keyExtractor={(item) => item.id.toString()}
                                      numColumns={3}
                                      className={'mt-2 pb-32'}
                                      scrollEnabled={false}
                                      columnWrapperStyle={{
                                          justifyContent: 'flex-start',
                                          gap: 20,
                                          paddingRight: 5,
                                          marginBottom: 10
                                      }}
                            />
                        </View>
                    )}


                </ScrollView>
            </LinearGradient>
        </View>
    );
}
